import { Button } from "./components/button"

export const Home = () => {
    return (
        <div>
            <h1>E-commerce</h1>

            <Button id="btn-1" classes="btn btn-primario" dataToggle="modal" type="button" text="Click acá"></Button>
            <Button id="btn-2" classes="btn btn-secundario" dataToggle="dropdown" type="button" text="Desplegar"></Button>
        </div>
    );
};