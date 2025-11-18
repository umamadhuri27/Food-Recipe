import { GlobalContext } from '../../Context';
import { useContext } from 'react';
import RecipeItem from '../../Components/Recipe-item';

export default function Fav(){
   const { favList } = useContext(GlobalContext);
     
     return (
        <div className="py-8 container mx-auto flex flex-wrap justify-center gap-10">
      {favList && favList.length > 0 ? (
        favList.map((item) => <RecipeItem item={item} />)
      ) : (
        <div>
          <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
            Nothing is added in favorites.
          </p>
        </div>
      )}
    </div>
     );
}