import PrintingProducts from "./Products";

const App = () =>{

return (
  <div
    style={{
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      backgroundColor: "#f4f6f8",
      minHeight: "100vh"
    }}
  >
    <header
      style={{
        textAlign: "center",
        marginBottom: "30px",
        padding: "15px",
        backgroundColor: "#2c3e50",
        color: "#fff",
        borderRadius: "8px"
      }}
    >
      <h1 style={{ margin: 0 }}>
        My MERN Project ⚡ <br />
        <small style={{ fontWeight: "normal", fontSize: "16px" }}>
          Mini Task: Connecting Backend to Frontend
        </small>
      </h1>
    </header>

    <main>
      <PrintingProducts />
    </main>
  </div>
);

  //In React, component names must start with a capital letter. If your component is like this: "printingProducts".... React thinks <printingProducts /> is a custom HTML tag, not a component. That’s why it says:
  //Property 'printingProducts' does not exist on type 'JSX.IntrinsicElements'
}

export default App;