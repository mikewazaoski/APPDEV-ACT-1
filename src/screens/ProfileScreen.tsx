import { Text, View, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AppHeader from '../components/AppHeader';
import { authLogout } from '../app/actions';

const CREAM      = '#FFFDF4';
const CARD_BG    = '#FFF8E7';
const BORDER     = '#F0D9A8';
const BROWN_DARK = '#5C3D1E';
const BROWN_MID  = '#8B5E3C';
const CARAMEL    = '#C49A6C';
const PASTEL_YLW = '#FDF3D0';
const WARM_WHITE = '#FFFFFF';

interface AuthState {
  data?: {
    user?: {
      name?: string;
      email?: string;
    };
    token?: string;
  };
}

interface RootState {
  auth: AuthState;
}

const ProfileScreen = () => {
    const dispatch = useDispatch();
    const { data } = useSelector((state: RootState) => state.auth);

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => { dispatch(authLogout()); },
                },
            ]
        );
    };

    return (
        <View style={styles.screen}>

            <View style={styles.blobTopRight} />
            <View style={styles.blobBottomLeft} />
            <View style={styles.blobMidRight} />

            <AppHeader title="Profile" subtitle={`Welcome, ${data?.user?.name || 'User'}! \ud83d\udc3e`} />

            <View style={styles.container}>

                {/* avatar circle */}
                <View style={styles.avatarWrapper}>
                    <View style={styles.avatarCircle}>
                        <Text style={styles.avatarEmoji}> \ud83d\udc3e</Text>
                    </View>
                    <Text style={styles.avatarName}>{data?.user?.name || 'User'}</Text>
                    <Text style={styles.avatarEmail}>{data?.user?.email || ''}</Text>
                </View>

                {/* info card */}
                <View style={styles.card}>
                    <Text style={styles.sectionLabel}>Account Details</Text>

                    <View style={styles.infoBlock}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoIcon}> \ud83d\udc64</Text>
                            <View>
                                <Text style={styles.infoLabel}>Full Name</Text>
                                <Text style={styles.infoValue}>{data?.user?.name || 'Not available'}</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.infoIcon}> \u2709\ufe0f</Text>
                            <View>
                                <Text style={styles.infoLabel}>Email Address</Text>
                                <Text style={styles.infoValue}>{data?.user?.email || 'Not available'}</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.infoIcon}> \u2705</Text>
                            <View>
                                <Text style={styles.infoLabel}>Status</Text>
                                <Text style={styles.infoValue}>Active & Logged In</Text>
                            </View>
                        </View>
                    </View>

                    <Text style={styles.subtext}>
                        This is where your profile information will appear. You can extend this
                        screen with more details later.
                    </Text>

                    <TouchableOpacity onPress={handleLogout} activeOpacity={0.85}>
                        <View style={styles.logoutBtn}>
                            <Text style={styles.logoutBtnText}>Sign Out</Text>
                        </View>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: CREAM,
        overflow: 'hidden',
    },

    // blobs
    blobTopRight: {
        position: 'absolute',
        top: -70,
        right: -70,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: PASTEL_YLW,
        opacity: 0.7,
    },
    blobBottomLeft: {
        position: 'absolute',
        bottom: -90,
        left: -90,
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: '#F5E6C8',
        opacity: 0.55,
    },
    blobMidRight: {
        position: 'absolute',
        top: '40%',
        right: -50,
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: '#FAE8C8',
        opacity: 0.4,
    },

    // layout
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
        alignItems: 'center',
    },

    // avatar
    avatarWrapper: {
        alignItems: 'center',
        marginBottom: 20,
    },
    avatarCircle: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: CARD_BG,
        borderWidth: 3,
        borderColor: BORDER,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: CARAMEL,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 10,
    },
    avatarEmoji: {
        fontSize: 36,
    },
    avatarName: {
        fontSize: 18,
        fontWeight: '700',
        color: BROWN_DARK,
        letterSpacing: 0.3,
    },
    avatarEmail: {
        fontSize: 12,
        color: CARAMEL,
        marginTop: 2,
        letterSpacing: 0.2,
    },

    // card
    card: {
        width: '100%',
        backgroundColor: CARD_BG,
        borderRadius: 28,
        paddingHorizontal: 22,
        paddingVertical: 24,
        borderWidth: 1.5,
        borderColor: BORDER,
        shadowColor: CARAMEL,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: CARAMEL,
        letterSpacing: 1.4,
        textTransform: 'uppercase',
        marginBottom: 12,
    },

    // info block
    infoBlock: {
        backgroundColor: WARM_WHITE,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: BORDER,
        marginBottom: 18,
        overflow: 'hidden',
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 14,
    },
    infoIcon: {
        fontSize: 20,
        width: 28,
        textAlign: 'center',
    },
    infoLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: CARAMEL,
        letterSpacing: 0.6,
        textTransform: 'uppercase',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: BROWN_DARK,
    },
    divider: {
        height: 1,
        backgroundColor: BORDER,
        marginHorizontal: 16,
    },

    subtext: {
        fontSize: 12.5,
        color: CARAMEL,
        marginBottom: 22,
        lineHeight: 19,
        textAlign: 'center',
    },

    // logout
    logoutBtn: {
        paddingVertical: 15,
        borderRadius: 999,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#D4956A',
        backgroundColor: '#FDF0E4',
    },
    logoutBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: BROWN_MID,
        letterSpacing: 1,
    },
});

export default ProfileScreen;
