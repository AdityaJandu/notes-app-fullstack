interface LayoutProps {
    children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <main className="flex flex-col flex-1 h-full w-full bg-muted">
            {children}
        </main>
    )
};

export default Layout;