import { ConversationsLayout } from "@/features/dashboard/ui/layouts/converations-layout";


const Layout = ({
    children
  }: { children: React.ReactNode; }) => {
    return <ConversationsLayout>{children}</ConversationsLayout>
};
  
export default Layout;
  