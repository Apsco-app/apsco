import { supabase, isSupabaseConfigured } from '../src/config/supabase'; // <--- ASSUME THIS PATH

/**
 * Subscribes to changes in school configuration (classes, fees, etc).
 */
export const subscribeToSchoolConfig = (schoolId, callback) => {
    if (!isSupabaseConfigured) {
        console.warn('[Supabase] Missing configuration. Realtime subscriptions are disabled.');
        return () => {};
    }
    const channel = supabase.channel(`school_config_channel_${schoolId}`);
    const tables = [
        'classes',
        'class_field_config',
        'admissions_settings',
        'admissions_config',
        'admissions',
    ];

    tables.forEach((table) => {
        channel.on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table,
                filter: `school_id=eq.${schoolId}`,
            },
            (payload) => {
                console.log('Realtime Config Update:', table, payload.eventType);
                callback(payload);
            }
        );
    });

    channel.subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

/**
 * Subscribes to application status updates for a specific user.
 * Triggered when an admin approves or rejects an application.
 */
export const subscribeToUserApplications = (userId, callback) => {
    if (!isSupabaseConfigured) {
        console.warn('[Supabase] Missing configuration. Realtime subscriptions are disabled.');
        return () => {};
    }
    const channel = supabase.channel(`user_apps_${userId}`);

    channel
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'applicants',
                filter: `applicant_user_id=eq.${userId}`,
            },
            (payload) => {
                console.log('Realtime Application Update:', payload.new?.status);
                callback(payload);
            }
        )
        .subscribe();

    return () => supabase.removeChannel(channel);
};

export const subscribeToSchools = (callback) => {
    if (!isSupabaseConfigured) {
        console.warn('[Supabase] Missing configuration. Realtime subscriptions are disabled.');
        return () => {};
    }
    const channel = supabase.channel('schools_realtime');

    channel
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'schools' },
            (payload) => {
                console.log('Realtime Schools Update:', payload.eventType);
                callback(payload);
            }
        )
        .subscribe();

    return () => supabase.removeChannel(channel);
};
