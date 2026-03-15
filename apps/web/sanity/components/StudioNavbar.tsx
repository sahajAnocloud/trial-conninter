import { NavbarProps } from 'sanity';
import { Flex, Box, Button, Card, Text } from '@sanity/ui';
import { LeaveIcon } from '@sanity/icons';
import { signOut } from 'next-auth/react';

export function StudioNavbar(props: NavbarProps) {
    return (
        <Card borderBottom style={{ background: '#fff', zIndex: 100 }}>
            {/* Custom Global Styles for Sanity Studio Navbar Icons */}
            <style jsx global>{`
                /* Target all icons in the top navbar area */
                header[data-testid="studio-navbar"] svg {
                    width: 22px !important;
                    height: 22px !important;
                }
                /* Ensure icons inside buttons/pills are also scaled */
                header[data-testid="studio-navbar"] button svg,
                header[data-testid="studio-navbar"] [role="button"] svg {
                    width: 22px !important;
                    height: 22px !important;
                }
                /* Specific adjustment for the Drafts pill icon */
                header[data-testid="studio-navbar"] [data-testid="drafts-pill"] svg {
                    width: 18px !important;
                    height: 18px !important;
                }
                /* Improve spacing between right-side elements */
                header[data-testid="studio-navbar"] > div > div:last-child > div {
                    gap: 16px !important;
                    align-items: center !important;
                }
                /* Premium touch: subtle transition on hover */
                header[data-testid="studio-navbar"] button:hover svg {
                    transform: scale(1.1);
                    transition: transform 0.2s ease;
                }
            `}</style>
            <Flex align="center" justify="space-between" paddingX={4} paddingY={2}>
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
                        style={{
                            borderRadius: '12px',
                            fontWeight: 600,
                            letterSpacing: '0.3px',
                            padding: '10px 20px',
                            boxShadow: '0 2px 4px rgba(219, 38, 41, 0.1)',
                            transition: 'all 0.2s ease'
                        }}
                        onClick={() => signOut({ callbackUrl: '/admin/login' })}
                    />
                </Box>
            </Flex>
        </Card>
    );
}
