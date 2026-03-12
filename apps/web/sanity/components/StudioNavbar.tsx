import { NavbarProps } from 'sanity';
import { Flex, Box, Button, Card, Text } from '@sanity/ui';
import { LeaveIcon } from '@sanity/icons';
import { signOut } from 'next-auth/react';

export function StudioNavbar(props: NavbarProps) {
    return (
        <Card borderBottom style={{ background: '#fff', zIndex: 100 }}>
            <Flex align="center" justify="space-between" paddingX={3} paddingY={2}>
                <Box flex={1}>
                    {props.renderDefault(props)}
                </Box>
                <Box paddingLeft={3}>
                    <Button
                        fontSize={2}
                        icon={LeaveIcon}
                        padding={3}
                        text="Sign Out"
                        tone="critical"
                        mode="bleed"
                        style={{
                            borderRadius: '8px',
                            fontWeight: 600,
                            letterSpacing: '0.2px'
                        }}
                        onClick={() => signOut({ callbackUrl: '/admin/login' })}
                    />
                </Box>
            </Flex>
        </Card>
    );
}
