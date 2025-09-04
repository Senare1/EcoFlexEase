<?php

namespace App\Http\Controllers\commons;

use App\Http\Controllers\Controller;
use App\Http\Resources\Inventaires\InventoryResource;
use App\Http\Resources\Inventaires\InventorySessionResource;
use App\Http\Resources\Materiels\AgencyResource;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\OfficeResource;
use App\Http\Resources\Materiels\PartitionResource;
use App\Http\Resources\Utilisateurs\UserResource;
use App\Models\Inventaires\Inventory;
use App\Models\Inventaires\InventorySession;
use App\Models\Materiels\Agency;
use App\Models\Materiels\Granting;
use App\Models\Materiels\Material;
use App\Models\Materiels\Office;
use App\Models\Materiels\Partition;
use App\Models\Utilisateurs\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommonController extends Controller
{
    /**
     * Get the last sessions
     */
    public function currentSession()
    {
        $session = InventorySession::where('is_closed', false)->first();

        if (!$session) {
            return response()->json([
                'status' => false,
                'message' => 'Pas de session active.'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'session' => new InventorySessionResource($session)
        ], 200);
    }

    /**
     * Return material state,status enum
     */
    public function getMaterialAttributes(){
        $status = [
            'Présent',
            'Abscent'
        ];
        $state = [
            'Neuf',
            'En bon état',
            'Usagé',
            'Défectueux',
            'En réparation',
        ];
        return response()->json([
            "status"=>true,
            "attributes"=>[
                "state"=>$state,
                "status"=>$status,
            ]
        ]);
    }

    /**
     * Return affiliate towns enum
     */
    public function getAffiliateCountries(){
        $countries = [
            'Bénin','Burkina Faso',
            'Cap-Vert','Côte d\'Ivoire',
            'Gambie','Ghana','Guinée',
            'Guinée-Bissau','Liberia','Mali',
            'Niger','Nigeria','Sénégal','Sierra Leone',
            'Togo','Cameroun','Centrafrique','Congo','Gabon',
            'Tchad','Guinée Équatoriale','Burundi','Kenya',
            'Ouganda','Rwanda','Soudan du Sud',
            'Tanzanie','Angola','Malawi','Mozambique',
            'Zambie','Zimbabwe','São Tomé-et-Príncipe',
            'France','Royaume-Uni','Chine','Dubaï',
            'Afrique du Sud'
        ];
        return response()->json([
            "status"=>true,
            "countries"=>$countries,
        ]);
    }

    public function getAgencyTowns(){
        $towns = [
            'Ouagadougou',
            'Bobo Dioulasso',
            'Koudougou',
            "Fada N'Gourma",
            'Banfora',
            'Kaya',
            'Dédougou',
            'Ouhigouya',
            'Ziniaré'
        ];
        return response()->json([
            "status"=>true,
            "towns"=>$towns,
        ]);
    }

    public function getMotives(){
        $motives = [
            "Nouvelle affectation",
            "Défaillance du matériel actuel",
            "Amélioration des conditions de travail",
            "Extension d’équipe ou de département",
            "Réorganisation ou déménagement",
            "Matériel temporaire pour un projet",
            "Perte ou vol",
            "Renouvellement périodique",
            "Mise en conformité réglementaire",
            "Spécification de poste ou promotion"
          ];
          return response()->json([
            "status"=>true,
            "motives"=>$motives,
        ]);
    }

    public function getTypes(){
        $types = [
            'pdf',
            'docx',
            'xlsx',
            'pptx',
            'txt'
        ];
        return response()->json([
            "status"=>true,
            "types"=>$types,
        ]);
    }

    public function getGrantableMaterials(){
        $grantableMaterials = Material::all()->where("is_granted",false);
        return response()->json([
            "status"=>true,
            "grantableMaterials"=>$grantableMaterials,
        ],200);
    }



    public function getGrantInfo(): JsonResponse
    {
        // Compter le nombre total de matériels
        $total_material = Material::count();

        // Compter le nombre total d'octrois
        $total_granting = Granting::count();

        // Compter le nombre d'octrois expirés (end <= aujourd'hui)
        $total_expired_granting = Granting::where("is_actual",false)->count();

        // Compter le nombre de matériels déclassés (état "Abscent" ou statut "Perdu")
        $total_downgrade = Material::where('is_downgraded', true)
            // ->orWhere('state', 'Perdu')
            ->count();

        // Filtrer les nouvels enregistrements de matériels
        $new_materials = Material::take(3)->get();

        // Filtrer les nouvels octrois de matériels
        $new_grantings = Granting::take(3)->get();

        // Retourner la réponse JSON
        return response()->json([
            "status" => true,
            "message" => "Succès",
            "total" => [
                "material" => $total_material,
                "granting" => $total_granting,
                "expired_granting" => $total_expired_granting,
                "downgrade" => $total_downgrade,
                "new_grantings" => GrantingResource::collection($new_grantings),
                "new_materials" => MaterialResource::collection($new_materials),
            ]
        ]);
    }

    public function getChiefInfo(){
        //All closed sessions
        $closed_sessions = InventorySession::where('is_closed',true)->count();

        //All sessions
        $sessions = InventorySession::count();

        //All running sessions
        $running_sessions = InventorySession::where("is_closed",false)->count();

        //All inventoried material
        $total_material_inventoried = Inventory::count();

        //Take some newly sessions
        $new_inventory_sessions = InventorySession::take(3)->get();
        $new_inventories = Inventory::take(3)->get();

        return response()->json(
            [
                "status"=>true,
                "total_inventory_session"=> $sessions,
                "total_closed_inventory_session" =>$closed_sessions,
                "total_material_inventoried" => $total_material_inventoried,
                "total_running_inventory_sessions" => $running_sessions,
                "new_inventory_sessions" => InventorySessionResource::collection($new_inventory_sessions),
                "new_inventories" => InventoryResource::collection($new_inventories),
            ],200);
    }

    public function getInventorInfo()
    {
        $user = Auth::user();

        // Récupérer tous les inventaires de l'inventoriste
        $inventories = Inventory::where("inventor_id", $user->id)->with("inventorySession")->get();

        // Matériels liés aux inventaires
        $materials = $inventories->map->material;

        // Toutes les sessions d'inventaire auxquelles il a participé
        $participated_sessions = $inventories->map->inventorySession->unique();

        // Toutes les sessions en cours
        $running_sessions = InventorySession::where("is_closed", false)->get();

        // Tous les matériels inventoriés
        $all_materials = $inventories->map->material;

        // Prendre quelques nouvelles sessions
        $new_inventory_sessions = InventorySession::latest()->take(3)->get();

        // Prendre quelques nouveaux inventaires
        $new_inventories = $inventories->take(3);

        return response()->json([
            "status" => true,
            "inventor" => [
                "materials" => $materials,
                "participated_sessions" => InventorySessionResource::collection($participated_sessions),
                "running_sessions" => InventorySessionResource::collection($running_sessions),
                "closed_sessions" => InventorySessionResource::collection(
                    $participated_sessions->filter(fn($session) => $session->is_closed)
                ),
            ],
            "total" => [
                "inventoried_material" => $inventories->count(),
                "running_sessions" => $running_sessions->count(),
                "participated_sessions" => $participated_sessions->count(),
                "closed_inventory_session" => $participated_sessions->filter(fn($session) => $session->is_closed)->count(),
                "new_inventories" => InventoryResource::collection($new_inventories),
                "new_inventory_sessions" => InventorySessionResource::collection($new_inventory_sessions),
            ],
        ], 200);
    }


    public function getInventorStatistiques(){
        $user = Auth::user();

        //Get its all inventories
        $inventories = Inventory::where("inventor_id",$user->id)->get();
        $materials = InventorySession::where("inventor_id",$user->id)->get();

    }

    public function getInventorAllInfo(){
        $user = Auth::user();
        $inventories = Inventory::where("inventor_id",$user->id)->get();

        return response()->json([
            "status"=>true,
            "inventories"=>InventoryResource::collection($inventories->unique()),
            "sessions" => InventorySessionResource::collection($inventories->pluck("inventorySession")->unique()),
        ]);
    }

    public function commMaterialsForAgency(Request $request){
        $agency = Agency::find($request->id);
        if (!$agency) {
            return response()->json([
                "status" => false,
                "message" => "Agence non trouvée"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $agency->grantings()->where('isActual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->pluck('material');

        return response()->json([
            "status" => true,
            "message" => "Tous les matériels octroyés proprement à l'agence",
            "materials" => $materials,
            "total" => $materials->count()
        ], 200);
    }

    public function commMaterialsForOffice(Request $request){
        $office = Office::find($request->id);
        if (!$office) {
            return response()->json([
                "status" => false,
                "message" => "Bureau non trouvé"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $office->grantings()->where('isActual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->pluck('material');

        return response()->json([
            "status" => true,
            "message" => "Tous les matériels octroyés proprement au bureau",
            "office_materials" => $materials,
            "total_materials" => $materials->count()
        ], 200);
    }

    public function commMaterialsForPartition(Request $request){
        $partition = Partition::find($request->id);
        if (!$partition) {
            return response()->json([
                "status" => false,
                "message" => "Partition non trouvée"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $partition->grantings()->where('isActual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->pluck('material');

        return response()->json([
            "status" => true,
            "message" => "Tous les matériels octroyés proprement à la partition",
            "partition_materials" => $materials,
            "total_materials" => $materials->count()
        ], 200);
    }

    public function commMaterialsForUser(Request $request){
        $user = User::find($request->id);
        if (!$user) {
            return response()->json([
                "status" => false,
                "message" => "Utilisateur non trouvé"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $user->grantings()->where('isActual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->pluck('material');

        $material_in = $materials->where("isActualInventory",false)->get();

        //Récuperer les matériels qui ne sont pas inventoiriés
        // $materials = ;

        return response()->json([
            "status" => true,
            "message" => "Tous les matériels octroyés proprement à l'utilisateur",
            "materials" => MaterialResource::collection($materials),
            "inventoried" => "",
            "not_inventoried" => "",
            "total" => $materials->count()
        ], 200);
    }


    // public function chiefStatistique()
    // {
    //     // Récupérer les statistiques des inventaires groupées par session
    //     $states = InventorySession::withCount([
    //         'inventories as number_inventories_with_good_state' => function ($query) {
    //             $query->where('material_state', 'En bon état');
    //         },
    //         'inventories as number_inventories_with_bad_state' => function ($query) {
    //             $query->where('material_state', 'Usagé');
    //         },
    //         'inventories as number_inventories_with_present_status' => function ($query) {
    //             $query->where('material_status', 'Présent');
    //         },
    //         'inventories as number_inventories_with_abscent_status' => function ($query) {
    //             $query->where('material_status', 'Abscent');
    //         }
    //     ])->get(['id','name']); // On récupère juste l'ID et le nom de la session

    //     return response()->json(["status"=>true,"states"=>$states]);
    // }

    public function chiefStatistique()
{
    $states = InventorySession::withCount([
        'inventories as number_inventories_with_good_state' => fn($q) => $q->where('material_state', 'En bon état'),
        'inventories as number_inventories_with_bad_state' => fn($q) => $q->where('material_state', 'Usagé'),
        'inventories as number_inventories_with_present_status' => fn($q) => $q->where('material_status', 'Présent'),
        'inventories as number_inventories_with_abscent_status' => fn($q) => $q->where('material_status', 'Abscent')
    ])->get(['id', 'name'])->map(function ($session) {
        return [
            'id' => $session->id,
            'name' => $session->name,
            'Bon état' => $session->number_inventories_with_good_state,
            'Usagé' => $session->number_inventories_with_bad_state,
            'Présent' => $session->number_inventories_with_present_status,
            'Abscent' => $session->number_inventories_with_abscent_status
        ];
    });

    return response()->json(["status" => true, "states" => $states]);
}

    public function getInventoryOptions(){
        return response()->json([
            "status"=>true,
            "agencies"=>AgencyResource::collection(Agency::all()),
            "partitions"=>PartitionResource::collection(Partition::all()),
            "offices"=>OfficeResource::collection(Office::all()),
            "users"=>UserResource::collection(User::all()),
        ]);
    }

    public function getMaterialWithCodeImmobilisation(Request $request){
        $material = Material::find('code_immobilisation',$request->code_immobilisation);
        return response()->json([
            "status"=>true,
            "material"=>$material
        ],200);
    }


}

