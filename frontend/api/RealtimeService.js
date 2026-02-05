import { supabase } from '../src/config/supabase'; // <--- ASSUME THIS PATH

/**
 * Subscribes to changes in school configuration (classes, fees, etc).
 */
export const subscribeToSchoolConfig = (schoolId, callback) => {
    const channel = supabase.channel(`school_config_channel_${schoolId}`);

    channel
        .on(
            'postgres_changes', 
            { 
                event: '*', 
                schema: 'public', 
                table: 'school_configs', 
                filter: `school_id=eq.${schoolId}` 
            },
            (payload) => {
                console.log('Realtime Config Update:', payload.eventType);
                callback(payload);
            }
        )
        .subscribe();
    
    return () => {
        supabase.removeChannel(channel);
    };
};

/**
 * Subscribes to application status updates for a specific user.
 * Triggered when an admin approves or rejects an application.
 */
export const subscribeToUserApplications = (userId, callback) => {
    const channel = supabase.channel(`user_apps_${userId}`);

    channel
        .on(
            'postgres_changes', 
            { 
                event: 'UPDATE', 
                schema: 'public', 
                table: 'applications', 
                filter: `user_id=eq.${userId}` 
            },
            (payload) => {
                console.log('Realtime Application Update:', payload.new.status);
                callback(payload);
            }
        )
        .subscribe();
    
    return () => supabase.removeChannel(channel);
};