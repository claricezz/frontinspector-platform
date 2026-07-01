interface PageContainerProps {
    children: React.ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
    return (
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 xl:px-16 ">
            {children}
        </div>
    );
}