import { Link, usePage } from "@inertiajs/react";
import { HiBookOpen, HiUserCircle } from "react-icons/hi2";
import { GoPersonAdd } from "react-icons/go";
import { FaPersonCirclePlus, FaWpforms } from "react-icons/fa6";
import { CgTime } from "react-icons/cg";
import styled, { css } from "styled-components";
import { PiNumberCircleEight, PiStudentBold } from "react-icons/pi";
import { GiTeacher } from "react-icons/gi";
import { BiHome, BiMobile, BiSolidDashboard } from "react-icons/bi";
import { useState } from "react";
import {
    MdKeyboardArrowDown,
    MdLibraryBooks,
    MdOutlineHomeWork,
} from "react-icons/md";
import {
    LibraryBig,
    NewspaperIcon,
    PhoneCall,
    UserCircle2,
} from "lucide-react";

const SubMenu = styled.ul`
    display: flex;
    flex-direction: column;
    padding-left: 3.5rem;
    gap: 0.6rem;
`;

const DropdownButton = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 2.4rem;
    cursor: pointer;
    font-size: 1.6rem;
    font-weight: 500;
    color: var(--color-grey-600);

    & svg {
        width: 2.4rem;
        height: 2.4rem;
        color: var(--color-grey-400);
        transition: all 0.3s;
    }

    &:hover svg,
    &:active svg,
    &.active:link svg,
    &.active:visited svg {
        color: var(--color-brand-600);
    }
`;

const NavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
`;

const StyledNavLink = styled(Link)`
    ${(props) =>
        props.$active
            ? css`
                  display: flex;
                  align-items: center;
                  gap: 1.2rem;

                  font-size: 1.6rem;
                  font-weight: 500;
                  padding: 1.2rem 2.4rem;
                  transition: all 0.3s;
                  & svg {
                      width: 2.4rem;
                      height: 2.4rem;
                      color: var(--color-brand-600);
                      transition: all 0.5s;
                  }
                  color: var(--color-brand-600);
              `
            : css`
                  &:link,
                  &:visited {
                      display: flex;
                      align-items: center;
                      gap: 1.2rem;

                      font-size: 1.6rem;
                      font-weight: 500;
                      padding: 1.2rem 2.4rem;
                      transition: all 0.3s;
                      color: var(--color-grey-600);
                  }

                  /* This works because react-router places the active class on the active NavLink */

                  &:hover,
                  &:active,
                  &.active:link,
                  &.active:visited {
                      color: var(--color-grey-800);
                      background-color: var(--color-grey-50);
                      border-radius: var(--border-radius-sm);
                      color: var(--color-brand-600);
                  }

                  & svg {
                      width: 2.4rem;
                      height: 2.4rem;
                      color: var(--color-grey-400);
                      transition: all 0.3s;
                  }

                  &:hover svg,
                  &:active svg,
                  &.active:link svg,
                  &.active:visited svg {
                      color: var(--color-brand-600);
                  }
              `}
`;

const LogOut = styled(Link)`
    display: flex;
    align-items: center;
    gap: 1.2rem;

    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;

    &:hover,
    &:active,
    &.active:visited {
        color: var(--color-grey-800);
        background-color: var(--color-grey-50);
        border-radius: var(--border-radius-sm);
        color: var(--color-brand-600);
    }
`;

function MainNav() {
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    const user = usePage().props.auth;
    const name = usePage().props.auth.user;

    // const name = usePage().props.auth.user;
    return (
        <nav>
            <NavList>
                <li>
                    <StyledNavLink href="/main">
                        <BiHome />
                        <span>Home</span>
                    </StyledNavLink>
                </li>
                {user.role === "admin" && (
                    <>
                        <li>
                            <StyledNavLink href="/dashboard">
                                <BiSolidDashboard />
                                <span>Dashboard</span>
                            </StyledNavLink>
                        </li>

                        <li>
                            <StyledNavLink
                                href={route("new-student.create")}
                                $active={route().current("new-student.create")}
                            >
                                <GoPersonAdd />
                                <span>Add Student</span>
                            </StyledNavLink>
                        </li>
                    </>
                )}
                {(user.role === "admin" || user.role === "staff") && (
                    <>
                        <li>
                            <StyledNavLink
                                href="/students"
                                $active={route().current("/students")}
                            >
                                <PiStudentBold /> <span>Students</span>
                            </StyledNavLink>
                        </li>
                    </>
                )}
                {user.role === "admin" && (
                    <>
                        <li>
                            <DropdownButton
                                onClick={() => toggleMenu("academic")}
                            >
                                <span
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "1.2rem",
                                    }}
                                >
                                    <HiBookOpen />
                                    Academic
                                </span>
                                <MdKeyboardArrowDown
                                    style={{
                                        transform:
                                            openMenu === "academic"
                                                ? "rotate(180deg)"
                                                : "rotate(0)",
                                        transition: "0.3s",
                                    }}
                                />
                            </DropdownButton>

                            {openMenu === "academic" && (
                                <SubMenu>
                                    <li>
                                        <StyledNavLink href="/users">
                                            <UserCircle2 /> <span>Users</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/teachers">
                                            <GiTeacher /> <span>Teachers</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/courses">
                                            <HiBookOpen /> <span>Subjects</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/times">
                                            <CgTime /> <span>Time</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink
                                            href="/create-teacher"
                                            $active={route().current(
                                                "/students",
                                            )}
                                        >
                                            <FaPersonCirclePlus />
                                            <span>Add Teacher</span>
                                        </StyledNavLink>
                                    </li>
                                </SubMenu>
                            )}
                        </li>

                        <li>
                            <DropdownButton
                                onClick={() => toggleMenu("mobile")}
                            >
                                <span
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "1.2rem",
                                    }}
                                >
                                    <BiMobile />
                                    Mobile
                                </span>
                                <MdKeyboardArrowDown
                                    style={{
                                        transform:
                                            openMenu === "mobile"
                                                ? "rotate(180deg)"
                                                : "rotate(0)",
                                        transition: "0.3s",
                                    }}
                                />
                            </DropdownButton>

                            {openMenu === "mobile" && (
                                <SubMenu>
                                    <li>
                                        <StyledNavLink href="/mnewCourse">
                                            <NewspaperIcon />
                                            <span>New Courses</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/popcourse">
                                            <NewspaperIcon />
                                            <span>Popular Courses</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/contact">
                                            <PhoneCall />
                                            <span>Contact Us</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/form">
                                            <FaWpforms />
                                            <span>PDFs</span>
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/onlineEnroll">
                                            <FaWpforms />
                                            <span>Online Enroll</span>
                                        </StyledNavLink>
                                    </li>
                                </SubMenu>
                            )}
                        </li>
                    </>
                )}
                {(user.role === "admin" || user.role === "staff") && (
                    <>
                        <li>
                            <StyledNavLink href="/newScores">
                                <PiNumberCircleEight />
                                <span>Scores</span>
                            </StyledNavLink>
                        </li>
                        <li>
                            <StyledNavLink href="/attendes">
                                <FaWpforms />
                                <span>Attendance</span>
                            </StyledNavLink>
                        </li>
                        <li>
                            <StyledNavLink href="/homework">
                                <MdOutlineHomeWork />
                                <span>Homework</span>
                            </StyledNavLink>
                        </li>
                        <li>
                            <StyledNavLink href="/library">
                                <LibraryBig />
                                <span>Library</span>
                            </StyledNavLink>
                        </li>
                    </>
                )}

                <li>
                    <DropdownButton onClick={() => toggleMenu("user")}>
                        <span
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "1.2rem",
                            }}
                        >
                            <HiUserCircle />
                            <span>{name.name}</span>
                        </span>

                        <MdKeyboardArrowDown
                            style={{
                                transform:
                                    openMenu === "user"
                                        ? "rotate(180deg)"
                                        : "rotate(0deg)",
                                transition: "0.3s",
                            }}
                        />
                    </DropdownButton>

                    {openMenu === "user" && (
                        <SubMenu>
                            {user.role === "admin" && (
                                <>
                                    <li>
                                        <StyledNavLink
                                            href={route("profile.edit")}
                                        >
                                            Profile
                                        </StyledNavLink>
                                    </li>
                                    <li>
                                        <StyledNavLink href="/profile-register">
                                            Register
                                        </StyledNavLink>
                                    </li>
                                </>
                            )}

                            <li>
                                <LogOut href={route("logout")} method="post">
                                    Log Out
                                </LogOut>
                            </li>
                        </SubMenu>
                    )}
                </li>
            </NavList>
        </nav>
    );
}

export default MainNav;
