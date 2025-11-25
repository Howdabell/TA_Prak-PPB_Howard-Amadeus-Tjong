import { Tabs } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.gray[400],
                tabBarStyle: {
                    backgroundColor: Colors.white,
                    borderTopWidth: 1,
                    borderTopColor: Colors.gray[200],
                    paddingBottom: 5,
                    paddingTop: 5,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🏠</Text>,
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: 'Jelajahi',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔍</Text>,
                }}
            />
            <Tabs.Screen
                name="add-review"
                options={{
                    title: '',
                    tabBarIcon: ({ color }) => (
                        <View style={{
                            width: 56,
                            height: 56,
                            borderRadius: 28,
                            backgroundColor: Colors.primary,
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginTop: -20,
                        }}>
                            <Text style={{ fontSize: 28 }}>➕</Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="trending"
                options={{
                    title: 'Trending',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔥</Text>,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>👤</Text>,
                }}
            />
        </Tabs>
    );
}