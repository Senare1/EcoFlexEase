import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// const data = [
//     { name: 'Jan', ventes: 4000, depenses: 2400 },
//     { name: 'Fév', ventes: 3000, depenses: 1398 },
//     { name: 'Mar', ventes: 2000, depenses: 9800 },
//     { name: 'Avr', ventes: 2780, depenses: 3908 },
//     { name: 'Mai', ventes: 1890, depenses: 4800 },
//     { name: 'Juin', ventes: 2390, depenses: 3800 },
//     { name: 'Juillet', ventes: 2390, depenses: 3800 },
//     { name: 'Août', ventes: 2390, depenses: 3800 },
//     { name: 'Septembre', ventes: 2390, depenses: 3800 },
//     { name: 'Octobre', ventes: 2390, depenses: 3800 },
//     { name: 'Novembre', ventes: 2390, depenses: 3800 },
//     { name: 'Decembre', ventes: 2390, depenses: 3800 },
// ];


const data = [
    {
        "id": "124",
        "name": "Session Janvier",
        "En bon état": 17,
        "Usagé": 4,
        "Présent": 19,
        "Abscent": 10
    },
    {
        "id": "124",
        "name": "Session Février",
        "En bon état": 1,
        "Usagé": 8,
        "Présent": 23,
        "Abscent": 1
    },
    {
        "id": "124",
        "name": "Session Mars",
        "En bon état": 4,
        "Usagé": 12,
        "Présent": 5,
        "Abscent": 11
    },
    {
        "id": "124",
        "name": "Session Avril",
        "En bon état": 18,
        "Usagé": 0,
        "Présent": 14,
        "Abscent": 5
    },
    {
        "id": "124",
        "name": "Session Mai",
        "En bon état": 8,
        "Usagé": 28,
        "Présent": 9,
        "Abscent": 1
    },
    {
        "id": "124",
        "name": "Session Juin",
        "En bon état": 7,
        "Usagé": 12,
        "Présent": 9,
        "Abscent": 4
    },

]


const TestCharts = () => {
    return (
        <section className="content">
            <div className="container-fluid">
                <div className="row mt-3">
                    <div className="col">
                        <div className="card card-primary">
                            <div className="card-header">
                                <h3 className="card-title">Statistiques sur l'état d'utilisation d'un matériel</h3>
                            </div>
                            <div className="row mx-auto my-3 table table-responsive">
                                <LineChart width={1000} height={400} data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    {/* <Line type="monotone" dataKey="ventes" stroke="#8884d8" />
                                    <Line type="monotone" dataKey="depenses" stroke="#82ca9d" /> */}

                                    <Line type="monotone" dataKey="En bon état" stroke="#8884d8" />
                                    <Line type="monotone" dataKey="Usagé" stroke="#808080" />
                                    <Line type="monotone" dataKey="Présent" stroke="#82ca9d" />
                                    <Line type="monotone" dataKey="Abscent" stroke="#FF0000" />
                                </LineChart>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestCharts;
