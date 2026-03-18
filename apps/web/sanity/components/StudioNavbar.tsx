import { type NavbarProps, useWorkspace } from 'sanity'
import { Flex, Box, Button } from '@sanity/ui'
import { LeaveIcon } from '@sanity/icons'
import { signOut } from 'next-auth/react'

export function StudioNavbar(props: NavbarProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      height: '56px',
      background: '#0039FF',
      gap: '1rem',
    }}>
      <Box flex={1}>
        {props.renderDefault(props)}
      </Box>
      <Box>
        <Button
          fontSize={1}
          icon={LeaveIcon}
          padding={3}
          text="Sign Out"
          tone="critical"
          style={{
            borderRadius: '10px',
            fontWeight: 600,
            letterSpacing: '0.3px',
            transition: 'all 0.2s ease'
          }}
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
        />
      </Box>
    </div>
  )
}

