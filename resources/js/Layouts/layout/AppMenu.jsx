import React, { useContext } from "react";
import AppMenuitem from "./AppMenuitem";
import { LayoutContext } from "./context/layoutcontext";
import { MenuProvider } from "./context/menucontext";
import { Link } from "@inertiajs/react";

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

    const model = [
        {
            label: "Workspace",
            items: [
                {
                    label: "Dashboard",
                    icon: "pi pi-fw pi-home",
                    to: route("dashboard"),
                },
                {
                    label: "Projects",
                    icon: "pi pi-fw pi-briefcase",
                    to: route("project.index"),
                },
                {
                    label: "Partners",
                    icon: "pi pi-fw pi-users",
                    to: route("partner.index"),
                },
                {
                    label: "Income",
                    icon: "pi pi-fw pi-wallet",
                    to: route("income.index"),
                },
                {
                    label: "Diary",
                    icon: "pi pi-fw pi-book",
                    to: route("diary.index"),
                },
                {
                    label: "Expenditure",
                    icon: "pi pi-fw pi-chart-line",
                    to: route("output.index"),
                },
            ],
        },
    ];

    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) => {
                    return !item?.seperator ? (
                        <AppMenuitem
                            item={item}
                            root={true}
                            index={i}
                            key={item.label}
                        />
                    ) : (
                        <li className="menu-separator"></li>
                    );
                })}
            </ul>
        </MenuProvider>
    );
};

export default AppMenu;
