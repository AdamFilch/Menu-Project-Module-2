function MenuItem({ name, price }) {
  return (
    <>
      <p>
        <strong>{name}</strong>| {price}
      </p>
    </>
  )
}

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  )
}

const friedChicken = (
  <>
    <MenuItem name={"2pc Fried Chicken"} price={"RM 10.00"} />
    <MenuItem name={"6 piece mcNugget"} price={"RM 6.00"} />

    <h1>
      <span>

        <div>

        </div>
      </span>

    </h1>

  </>
)

function App() {
  return (
    <>
      <h1>Adams McDonalds</h1>
      <Category title={"Fried Chicken"} foods={friedChicken} />
    </>
  )
}

export default App