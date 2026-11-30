import { StyleSheet } from "react-native";

const GetStartednextStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 20,
        paddingTop: 4,
        paddingBottom: 8,
    },

    headerRow: {
        alignItems: 'flex-end',
        justifyContent: 'center',
        minHeight: 44,
        paddingHorizontal: 2,
        paddingBottom: 8,
    },

    skipButton: {
        minWidth: 64,
        minHeight: 36,
        paddingHorizontal: 12,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#FED7AA',
    },

    skipText: {
        color: '#DA7705',
        fontSize: 14,
        fontWeight: '800',
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 26,
        minHeight: 430,
        paddingHorizontal: 20,
        paddingVertical: 20,
        justifyContent: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 10,
    },

    logoContainer: {
        alignItems: 'center',
        marginBottom: 8,
    },

    image: {
        width: 190,
        height: 190,
        resizeMode: 'contain',
    },

    button: {
        backgroundColor: '#DA7705',
        height: 54,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        shadowColor: '#DA7705',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 0.4,
    },

    mainTitle: {
        color: '#1E293B',
        fontSize: 24,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 10,
  },

  subTitle: {
        color: '#64748B',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
        lineHeight: 20,
  },

  bulletList: {
    marginTop: 14,
    gap: 8,
  },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  bulletDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DA7705',
    marginRight: 10,
    marginTop: 6,
  },

  bulletText: {
    flex: 1,
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default GetStartednextStyles;
