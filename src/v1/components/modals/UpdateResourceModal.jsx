import React, { useEffect, useState } from 'react'
import showSuccessToast from '../ui/showSuccessToast';
import api from '../../services/api';

const UpdateResourceModal = ({ ressource }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        idressource: ressource?.idressource || '',
        nomressource: ressource?.nomressource || '',
        descriptionressource: ressource?.descriptionressource || '',
        rcode: ressource?.rcode || '',
    });

    // Chargement des ressources et initialisation du formData
    useEffect(() => {
        // Mise à jour du formData quand le user prop change
        if (ressource) {
            setFormData({
                idressource: ressource.idressource,
                nomressource: ressource.nomressource,
                descriptionressource: ressource.descriptionressource,
                rcode: ressource.rcode,
            });
        }
    }, [ressource]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.idressource) return;

        setLoading(true);

        try {
            const response = await api.put(`/auth/update-ressource/${formData.idressource}`, formData);
            if (response.data.success) {
                // Gérer le succès (fermer le modal, afficher un message, etc.)
                showSuccessToast({
                    title: response.data.message || "Ressource bien mis à jour",
                    timer: 3000 // Durée un peu plus longue pour une opération importante
                });
                // 2. Attendre que le toast soit affiché avant de recharger
                setTimeout(() => {
                    window.location.reload();
                }, 3005); // 3000ms (timer) + 200ms de marge

            } else {
                console.error("Erreur lors de la mise à jour", response.data.message);
            }
        } catch (error) {
            console.error("Erreur lors de la soumission", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div class="modal fade" id="updateRessourceModale" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="exampleModalLabel">Mettre à jour une ressource </h5>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-12 col-lg-6">
                                    <div class="form-group">
                                        <label for="nomressource" class="col-form-label">Nom de la ressource</label>
                                        <input
                                            type="text"
                                            placeholder='Entrer le nom ici'
                                            class="form-control"
                                            id="nomressource"
                                            name='descriptionressource'
                                            value={formData.nomressource}
                                            onChange={(e) => setFormData(prev => ({ ...prev, nomressource: e.target.value }))}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-12 col-lg-6">
                                    <div class="form-group">
                                        <label for="recipient-name" class="col-form-label">Code de la ressource</label>
                                        <input
                                            type="text"
                                            placeholder='Entrer le code ici'
                                            class="form-control"
                                            id="rcode"
                                            name='rcode'
                                            value={formData.rcode}
                                            onChange={(e) => setFormData(prev => ({ ...prev, rcode: e.target.value }))}
                                            required
                                        />
                                    </div>

                                </div>
                            </div>
                            <div class="form-group">
                                <label for="descriptionressource" class="col-form-label">Description de la ressource</label>
                                <textarea
                                    type="text"
                                    placeholder='Entrer la description ici'
                                    class="form-control"
                                    id="descriptionressource"
                                    name='descriptionressource'
                                    value={formData.descriptionressource}
                                    onChange={(e) => setFormData(prev => ({ ...prev, descriptionressource: e.target.value }))}
                                    required
                                    rows={2}
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" data-dismiss="modal">Annuler</button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                                            Mise à jour...
                                        </>
                                    ) : "Mettre à jour"}
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div >
        </div >
    )
}

export default UpdateResourceModal