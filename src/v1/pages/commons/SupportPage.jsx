import React, { useState } from 'react';

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: ''
  });

  // Catégories de questions
  const categories = [
    { id: 'assurance', name: 'Assurance véhicule', icon: 'bi-shield-check' },
    { id: 'flotte', name: 'Gestion de flotte', icon: 'bi-truck' },
    { id: 'sinistre', name: 'Déclaration sinistre', icon: 'bi-exclamation-triangle' },
    { id: 'paiement', name: 'Paiement & Facturation', icon: 'bi-credit-card' },
    { id: 'technique', name: 'Problème technique', icon: 'bi-tools' },
    { id: 'autre', name: 'Autre question', icon: 'bi-question-circle' }
  ];

  // FAQ par catégories
  const faqData = {
    assurance: [
      {
        question: "Comment ajouter un véhicule à ma police d'assurance ?",
        answer: "Pour ajouter un véhicule, rendez-vous dans l'onglet 'Mes véhicules' et cliquez sur 'Ajouter un véhicule'. Vous devrez fournir les informations techniques du véhicule et les documents requis."
      },
      {
        question: "Quels documents sont nécessaires pour assurer un nouveau véhicule ?",
        answer: "Vous aurez besoin de la carte grise, du permis de conduire du principal conducteur, et d'un justificatif de domicile de moins de 3 mois."
      }
    ],
    flotte: [
      {
        question: "Comment suivre la consommation de carburant de ma flotte ?",
        answer: "Notre tableau de bord de gestion de flotte permet de suivre la consommation via des rapports détaillés. Vous pouvez filtrer par période, véhicule ou conducteur."
      },
      {
        question: "Puis-je définir des alertes pour l'entretien des véhicules ?",
        answer: "Oui, vous pouvez configurer des alertes pour les révisions, changements de pneus, vidanges et autres maintenance préventive dans les paramètres de gestion de flotte."
      }
    ],
    sinistre: [
      {
        question: "Comment déclarer un sinistre en urgence ?",
        answer: "En cas de sinistre, appelez immédiatement notre service dédié au 0 800 123 456 (24h/24 et 7j/7) puis complétez la déclaration en ligne dans les 48 heures."
      }
    ]
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous ajouterez la logique pour envoyer le formulaire
    console.log('Formulaire soumis:', formData);
    alert('Votre message a été envoyé. Notre équipe vous répondra dans les plus brefs délais.');
    setFormData({
      name: '',
      email: '',
      category: '',
      subject: '',
      message: ''
    });
  };

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="container">
        {/* En-tête */}
        <div className="row mb-1">
          <div className="col-12 text-center">
            <h1 className="display-5 fw-bold text-primary mb-3">
              <i className="bi bi-headset me-2"></i>
              Centre d'aide et support
            </h1>
            <p className="lead text-muted">
              Nous sommes là pour vous aider à résoudre tous vos problèmes liés à votre flotte et assurances
            </p>
          </div>
        </div>

        {/* Navigation par onglets */}
        <div className="row mb-1">
          <div className="col-12">
            <ul className="nav nav-pills justify-content-center mb-4" id="supportTabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'faq' ? 'active' : ''}`}
                  onClick={() => setActiveTab('faq')}
                >
                  <i className="bi bi-question-circle me-2"></i>FAQ
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
                  onClick={() => setActiveTab('contact')}
                >
                  <i className="bi bi-envelope me-2"></i>Nous contacter
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'resources' ? 'active' : ''}`}
                  onClick={() => setActiveTab('resources')}
                >
                  <i className="bi bi-file-earmark-text me-2"></i>Ressources
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Contenu des onglets */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Onglet FAQ */}
            {activeTab === 'faq' && (
              <div className="tab-content">
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="card border-0 shadow-sm">
                      <div className="card-header bg-white py-3">
                        <h2 className="h4 mb-0">
                          <i className="bi bi-search me-2 text-primary"></i>
                          Rechercher dans la FAQ
                        </h2>
                      </div>
                      <div className="card-body">
                        <div className="input-group input-group-lg">
                          <span className="input-group-text bg-transparent border-end-0">
                            <i className="bi bi-search text-muted"></i>
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Tapez votre question ici..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-12">
                    <h3 className="h5 text-muted mb-4">Catégories de questions</h3>
                  </div>
                </div>

                <div className="row g-4 mb-5">
                  {categories.map((category) => (
                    <div key={category.id} className="col-md-6 col-lg-4">
                      <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                        <div className="card-body text-center p-4">
                          <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                            <i className={`bi ${category.icon} fs-3 text-primary`}></i>
                          </div>
                          <h4 className="h5 mb-0">{category.name}</h4>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="row">
                  <div className="col-12">
                    <h3 className="h5 text-muted mb-4">Questions fréquentes</h3>
                    <div className="accordion row" id="faqAccordion">
                      {faqData.assurance.map((item, index) => (
                        <div className="col-12 col-lg-6 col-md-12 mb-3">
                        <div key={index} className="accordion-item border-0 mb-3 shadow-sm">
                          <h2 className="accordion-header">
                            <button
                              className={`accordion-button ${activeQuestion === index ? '' : 'collapsed'}`}
                              type="button"
                              onClick={() => toggleQuestion(index)}
                            >
                              {item.question}
                            </button>
                          </h2>
                          <div className={`accordion-collapse collapse ${activeQuestion === index ? 'show' : ''}`}>
                            <div className="accordion-body">
                              {item.answer}
                            </div>
                          </div>
                        </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Onglet Contact */}
            {activeTab === 'contact' && (
              <div className="tab-content">
                <div className="row">
                  <div className="col-lg-8 mx-auto">
                    <div className="card border-0 shadow-sm">
                      <div className="card-header bg-white py-1">
                        <h2 className="h3 mb-1 text-center">
                          <i className="bi bi-envelope me-2 text-primary"></i>
                          Contactez notre équipe support
                        </h2>
                      </div>
                      <div className="card-body p-1 p-md-5">
                        <form onSubmit={handleSubmit}>
                          <div className="row g-3">
                            <div className="col-md-6">
                              <label htmlFor="name" className="form-label">Nom complet</label>
                              <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                  <i className="bi bi-person text-muted"></i>
                                </span>
                                <input
                                  type="text"
                                  className="form-control border-start-0"
                                  id="name"
                                  name="name"
                                  value={formData.name}
                                  onChange={handleInputChange}
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-md-6">
                              <label htmlFor="email" className="form-label">Email</label>
                              <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                  <i className="bi bi-envelope text-muted"></i>
                                </span>
                                <input
                                  type="email"
                                  className="form-control border-start-0"
                                  id="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleInputChange}
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-12">
                              <label htmlFor="category" className="form-label">Catégorie</label>
                              <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                  <i className="bi bi-tag text-muted"></i>
                                </span>
                                <select
                                  className="form-select border-start-0"
                                  id="category"
                                  name="category"
                                  value={formData.category}
                                  onChange={handleInputChange}
                                  required
                                >
                                  <option value="">Sélectionnez une catégorie</option>
                                  {categories.map(category => (
                                    <option key={category.id} value={category.id}>{category.name}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <div className="col-12">
                              <label htmlFor="subject" className="form-label">Sujet</label>
                              <div className="input-group">
                                <span className="input-group-text bg-light border-end-0">
                                  <i className="bi bi-pencil text-muted"></i>
                                </span>
                                <input
                                  type="text"
                                  className="form-control border-start-0"
                                  id="subject"
                                  name="subject"
                                  value={formData.subject}
                                  onChange={handleInputChange}
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-12">
                              <label htmlFor="message" className="form-label">Message</label>
                              <div className="input-group">
                                <span className="input-group-text bg-light border-end-0 align-items-start pt-2">
                                  <i className="bi bi-chat-left-text text-muted"></i>
                                </span>
                                <textarea
                                  className="form-control border-start-0"
                                  id="message"
                                  name="message"
                                  rows="2"
                                  value={formData.message}
                                  onChange={handleInputChange}
                                  required
                                ></textarea>
                              </div>
                            </div>
                            <div className="col-12 mt-4">
                              <button type="submit" className="btn btn-primary btn-lg w-100 py-2">
                                <i className="bi bi-send me-2"></i>Envoyer le message
                              </button>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-5">
                  <div className="col-md-4 text-center mb-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                      <i className="bi bi-telephone fs-3 text-primary"></i>
                    </div>
                    <h4 className="h5">Support téléphonique</h4>
                    <p className="text-muted">Du lundi au vendredi, 9h-18h</p>
                    <a href="tel:+33123456789" className="btn btn-outline-primary">
                      <i className="bi bi-telephone me-2"></i>01 23 45 67 89
                    </a>
                  </div>
                  <div className="col-md-4 text-center mb-4">
                    <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                      <i className="bi bi-chat-dots fs-3 text-success"></i>
                    </div>
                    <h4 className="h5">Chat en direct</h4>
                    <p className="text-muted">Assistance immédiate</p>
                    <button className="btn btn-outline-success">
                      <i className="bi bi-chat-dots me-2"></i>Démarrer le chat
                    </button>
                  </div>
                  <div className="col-md-4 text-center mb-4">
                    <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                      <i className="bi bi-envelope fs-3 text-info"></i>
                    </div>
                    <h4 className="h5">Email</h4>
                    <p className="text-muted">Réponse sous 24h</p>
                    <a href="mailto:support@gesflo.com" className="btn btn-outline-info">
                      <i className="bi bi-envelope me-2"></i>Nous écrire
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Onglet Ressources */}
            {activeTab === 'resources' && (
              <div className="tab-content">
                <div className="row">
                  <div className="col-12 text-center mb-5">
                    <h2 className="h3 mb-3">Ressources utiles</h2>
                    <p className="text-muted">Documents, guides et tutoriels pour vous aider</p>
                  </div>
                </div>

                <div className="row g-4">
                  <div className="col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                      <div className="card-body text-center p-4">
                        <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                          <i className="bi bi-file-earmark-pdf fs-3 text-warning"></i>
                        </div>
                        <h4 className="h5">Guide d'utilisation</h4>
                        <p className="text-muted">Manuel complet de l'application</p>
                        <button className="btn btn-outline-warning">
                          <i className="bi bi-download me-2"></i>Télécharger
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                      <div className="card-body text-center p-4">
                        <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                          <i className="bi bi-play-btn fs-3 text-info"></i>
                        </div>
                        <h4 className="h5">Tutoriels vidéo</h4>
                        <p className="text-muted">Démonstrations en vidéo</p>
                        <button className="btn btn-outline-info">
                          <i className="bi bi-play-circle me-2"></i>Voir les vidéos
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                      <div className="card-body text-center p-4">
                        <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                          <i className="bi bi-journal fs-3 text-success"></i>
                        </div>
                        <h4 className="h5">FAQ complète</h4>
                        <p className="text-muted">Toutes les questions-réponses</p>
                        <button className="btn btn-outline-success">
                          <i className="bi bi-book me-2"></i>Consulter
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Styles additionnels */}
      <style>
        {`
          .hover-shadow {
            transition: all 0.3s ease;
          }
          .hover-shadow:hover {
            transform: translateY(-5px);
            box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
          }
          .transition-all {
            transition: all 0.3s ease;
          }
          .nav-pills .nav-link.active {
            background-color: #0d6efd;
            color: white;
          }
          .accordion-button:not(.collapsed) {
            background-color: #f8f9fa;
            color: #0d6efd;
            font-weight: 600;
          }
        `}
      </style>
    </div>
  );
};

export default SupportPage;