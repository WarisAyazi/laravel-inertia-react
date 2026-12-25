import { Chart } from 'primereact/chart';
import React, { useContext, useEffect, useState } from 'react';
import {LayoutContext} from '@/Layouts/layout/context/layoutcontext';
import Layout from "@/Layouts/layout/layout.jsx";
import DashboardInfoCard from "@/Components/DashboardInfoCard.jsx";

const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
        { label: 'Income', data: [65, 59, 80, 81, 56, 72, 86], fill: true, backgroundColor: 'rgba(137, 164, 103, .12)', borderColor: '#668548', tension: .38, pointRadius: 3, pointBackgroundColor: '#668548' },
        { label: 'Expenditure', data: [28, 48, 40, 52, 42, 55, 47], fill: true, backgroundColor: 'rgba(209, 143, 97, .08)', borderColor: '#c87950', tension: .38, pointRadius: 3, pointBackgroundColor: '#c87950' }
    ]
};

const Dashboard = () => {
    const [lineOptions, setLineOptions] = useState({});
    const {layoutConfig} = useContext(LayoutContext);

    const applyLightTheme = () => {
        const lineOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
    };

    const applyDarkTheme = () => {
        const lineOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#ebedef'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                },
                y: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
    };

    useEffect(() => {
        if (layoutConfig.colorScheme === 'light') {
            applyLightTheme();
        } else {
            applyDarkTheme();
        }
    }, [layoutConfig.colorScheme]);

    return (
        <Layout>
            <div className="town-dashboard">
                <div className="town-welcome">
                    <div>
                        <span className="town-eyebrow">YOUR COMMUNITY, AT A GLANCE</span>
                        <h1>A better view of <em>your town.</em></h1>
                        <p>Track projects, people and the work moving your community forward.</p>
                    </div>
                    <div className="town-welcome-mark" aria-hidden="true"><i className="pi pi-sun"/><span>ST</span></div>
                </div>
                <div className="town-section-heading">
                    <div><span className="town-eyebrow">OVERVIEW</span><h2>Town snapshot</h2></div>
                    <span className="town-period"><i className="pi pi-calendar"/> This year</span>
                </div>
                <div className="grid town-stats">
                <DashboardInfoCard title="Orders"
                                   value="152"
                                   icon="map-marker"
                                   iconColor="blue"
                                   descriptionValue="24 new"
                                   descriptionText="since last visit">
                </DashboardInfoCard>
                <DashboardInfoCard title="Revenue"
                                   value="GHS 2.100"
                                   icon="map-marker"
                                   iconColor="orange"
                                   descriptionValue="%52+"
                                   descriptionText="since last week">
                </DashboardInfoCard>
                <DashboardInfoCard title="Customers" value="28441"
                                   descriptionValue="520"
                                   icon="inbox"
                                   iconColor="cyan"
                                   descriptionText="since last week">
                </DashboardInfoCard>
                <DashboardInfoCard title="Comments" value="152 Unread"
                                   descriptionValue="85"
                                   icon="comment"
                                   iconColor="purple"
                                   descriptionText="responded">
                </DashboardInfoCard>

                </div>
                <div className="town-section-heading town-finance-heading">
                    <div><span className="town-eyebrow">FINANCIAL PULSE</span><h2>Resources at work</h2></div>
                    <span className="town-period">A view across the year</span>
                </div>
                <div className="town-chart-card">
                    <div className="town-card-heading"><div><h3>Money in &amp; out</h3><p>A monthly look at community finances</p></div><span className="town-chart-note"><i className="pi pi-circle-fill"/> Income <i className="pi pi-circle-fill second"/> Expenditure</span></div>
                    <div className="town-chart"><Chart type="line" data={lineData} options={{...lineOptions, maintainAspectRatio: false, plugins: {...lineOptions.plugins, legend: {display: false}}, scales: { ...lineOptions.scales, y: {...lineOptions.scales?.y, beginAtZero: true, border: {display:false}}, x: {...lineOptions.scales?.x, border: {display:false}} }}} /></div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;

