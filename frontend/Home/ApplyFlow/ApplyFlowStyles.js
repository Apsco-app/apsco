import { StyleSheet } from 'react-native';
import { COLORS } from '../HomeStyles';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: { padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark },
  subTitle: { fontSize: 16, color: COLORS.textGrey, marginTop: 4 },
  
  // Form
  label: { fontSize: 14, fontWeight: '700', color: COLORS.textDark, marginTop: 20, marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 14,
    fontSize: 16, color: COLORS.textDark, backgroundColor: '#FAFAFA'
  },
  
  // Cards
  classCard: {
    padding: 16, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, marginBottom: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  classCardSelected: { borderColor: COLORS.primary, backgroundColor: '#E3F2FD' },
  
  // Upload
  uploadBox: {
    height: 120, borderWidth: 1, borderColor: COLORS.primary, borderStyle: 'dashed',
    borderRadius: 16, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9FE',
    marginTop: 8
  },
  
  // Footer
  footer: { padding: 16, borderTopWidth: 1, borderColor: '#F0F0F0' },
  btn: {
    backgroundColor: COLORS.primary, height: 56, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary,
    shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width:0, height:4 }, elevation: 5
  },
  btnDisabled: { backgroundColor: '#B0BEC5', elevation: 0 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  header: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: COLORS.textDark, 
    paddingHorizontal: 20, 
    marginTop: 20 
  },
  subHeader: { 
    fontSize: 15, 
    color: COLORS.textGrey, 
    paddingHorizontal: 20, 
    marginBottom: 20 
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    margin: 20,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});