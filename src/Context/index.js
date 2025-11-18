import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState('');
  const [loading, setLoading] = useState(true);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState(null);
  const [favList, setFavList] = useState([]);
  const navigate=useNavigate()
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`
      );
      const data = await res.json();

      if (data?.data?.recipes) {
        setRecipeList(data?.data?.recipes);
        setLoading(false);
        setSearchParam('');
        navigate('/')
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
      setSearchParam('');
    }
  }
  console.log(loading, recipeList);
  const handleAddToFav = (getCurrentItem) => {
    console.log(getCurrentItem);
    let cpyFavList = [...favList];
    const index = cpyFavList.findIndex((item) => item.id === getCurrentItem.id);
    if (index === -1) {
      cpyFavList.push(getCurrentItem);
    } else {
      cpyFavList.splice(index,1);
    }
    setFavList(cpyFavList);
  };
  console.log(favList, 'favList');

  return (
    <GlobalContext.Provider
      value={{
        searchParam,
        loading,
        recipeList,
        setSearchParam,
        recipeDetailsData,
        setRecipeDetailsData,
        handleSubmit,
        handleAddToFav,
        favList,
        setFavList,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
