import React from "react";
import GenericModal from "./GenericModal";
import Select from "react-select";

const Demo = () => {
  const options = [
    { value: "particulier", label: "Particulier" },
    { value: "societe", label: "Société" },
  ];

  return (
    <>
      {/* Bouton pour ouvrir */}
      <button
        type="button"
        className="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#demoModal"
      >
        Ouvrir le modal
      </button>

      {/* Modal générique */}
      <GenericModal id="demoModal" title="Démo Modal">
        <form>
          <div className="mb-3">
            <label className="form-label">Appartenance</label>
            <Select
              options={options}
              placeholder="Sélectionner..."
              menuPortalTarget={document.body} // ✅ évite les conflits d’overlay
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 2000 }),
              }}
            />
          </div>
          <button type="submit" className="btn btn-success">
            Enregistrer
          </button>
        </form>
      </GenericModal>
    </>
  );
};

export default Demo;
