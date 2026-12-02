import { requireAuth } from '@/modules/auth/actions';
import { AppShell } from '@/modules/workflows/components/app-shell';

export const instant = false;

const AppLayout = async ({ children }: LayoutProps<'/'>) => {
    const user=await requireAuth();
  return (
    <AppShell user={user}>{children}</AppShell>
  )
}

export default AppLayout