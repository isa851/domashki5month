import { categoryStore } from "../../store/store";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";

const HomePage = () => {
    const categories = categoryStore(s => s.categories);
    return (
        <main>
            {
                categories.map(item =>{
                    return <section key={item}>
                        <CategoryComponent category={item} limit={4} />
                    </section>
                })
            }
        </main>
    );
}

export default HomePage;
