import { Bar, Line, Pie } from 'react-chartjs-2';
import 'react-circular-progressbar/dist/styles.css';

const StatisticPage = () => {

  // Données pour les graphiques
  const parcEvolutionData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
    datasets: [
      {
        type: 'bar',
        label: 'Nouveaux contrats',
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
        data: [120, 190, 130, 170, 156, 165]
      },
      {
        type: 'line',
        label: 'Tendance (moyenne mobile)',
        backgroundColor: 'rgba(255, 99, 132, 0)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2,
        borderDash: [5, 5],
        pointBackgroundColor: 'rgba(255, 99, 132, 1)',
        data: [110, 140, 150, 155, 160, 163],
        tension: 0.4
      }
    ]
  };

  const sinistresEvolutionData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
    datasets: [
      {
        type: 'bar',
        label: 'Sinistres déclarés',
        backgroundColor: 'rgba(255, 159, 64, 0.6)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 1,
        data: [65, 59, 80, 81, 56, 55]
      },
      {
        type: 'line',
        label: 'Tendance sinistres',
        backgroundColor: 'rgba(75, 192, 192, 0)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(75, 192, 192, 1)',
        data: [60, 62, 70, 75, 65, 60],
        tension: 0.4
      }
    ]
  };

  const repartitionData = {
    labels: ['Automobile', 'Habitation', 'Professionnelle', 'Tous risques'],
    datasets: [
      {
        data: [300, 50, 100, 80],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0'
        ],
        hoverBackgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0'
        ]
      }
    ]
  };

  return (
    <div className="finance-dashboard container-fluid">
      {/* Header Section */}


      {/* Section Graphiques */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0">ÉVOLUTION DU PARC</h3>
            </div>
            <div className="card-body">
              <Bar
                data={parcEvolutionData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true
                    }
                  },
                  plugins: {
                    tooltip: {
                      mode: 'index',
                      intersect: false
                    }
                  },
                  hover: {
                    mode: 'nearest',
                    intersect: true
                  }
                }}
                height={300}
              />
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0">ÉVOLUTION DES SINISTRES</h3>
            </div>
            <div className="card-body">
              <Bar
                data={sinistresEvolutionData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true
                    },
                    
                  },
                  plugins: {
                    tooltip: {
                      mode: 'index',
                      intersect: false
                    }
                  }
                }}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Deuxième ligne de graphiques */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0">RÉPARTITION DES SINISTRES</h3>
            </div>
            <div className="card-body">
              <Pie
                data={repartitionData}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'right'
                    }
                  }
                }}
                height={300}
              />
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-light">
              <h3 className="h6 fw-bold mb-0">TENDANCE DES IMPAYÉS</h3>
            </div>
            <div className="card-body">
              <Line
                data={{
                  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                  datasets: [{
                    label: 'Montant des impayés',
                    data: [120000, 190000, 130000, 170000, 156000, 165000],
                    fill: false,
                    backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    tension: 0.4
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: false
                    }
                  }
                }}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Tableaux */}
      {/* ... (votre code existant pour les tableaux) ... */}
    </div>
  );
};

export default StatisticPage;