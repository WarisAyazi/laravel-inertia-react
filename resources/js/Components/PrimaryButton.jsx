import {Button} from "primereact/button";

export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <Button
            {...props}
            className={
                `bg-[color:var(--primary-color)] border border-transparent rounded-md font-medium text-white capitalize tracking-widest hover:bg-[color:var(--town-green-deep)] focus:bg-[color:var(--town-green-deep)] active:bg-[color:var(--town-green-deep)] focus:outline-none focus:ring-2 focus:ring-[color:var(--primary-color)] focus:ring-offset-2 transition ease-in-out duration-150 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </Button>
    );
}
