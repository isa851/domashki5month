import { useParams } from "react-router-dom";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";


const CategoryPage = () => {
    const params = useParams();

    return (
        <main>
            <section>
                <CategoryComponent category={params.category} />
            </section>
        </main>
    );
}

export default CategoryPage;
