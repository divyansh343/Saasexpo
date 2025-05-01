const Main = ({ children }) => {
  return (
    <main className='w-full min-h-screen bg-white bg-[linear-gradient(#e2e8f033_2px,transparent_2px),linear-gradient(90deg,#e2e8f033_2px,transparent_2px)] bg-[size:40px_40px]'>
      {children}
    </main>
  );
};

export default Main;
