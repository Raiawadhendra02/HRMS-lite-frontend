function Backdrop({ isOpen, closeSidebar }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={closeSidebar}
      style={{
        position: "fixed",
        inset: 0,
        backdropFilter: "blur(6px)",
        backgroundColor: "rgba(0,0,0,0.3)",
        zIndex: 1000
      }}
    />
  );
}

export default Backdrop;

