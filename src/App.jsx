import './App.css'
import Counter from './components/counter';



const App = () => {
  
  const title= "Counter App";


  return (
    <>
      <div>
      <Counter title={title} />
      </div>
    </>
  );
};

export default App;


