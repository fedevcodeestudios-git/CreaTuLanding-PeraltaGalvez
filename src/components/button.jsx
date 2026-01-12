export const Button = ({id, classes, dataToggle, type, text}) =>  {
    return(
        <button id={id} className={classes} dataToggle={dataToggle} type={type}>
            {text}
        </button>
    );
};