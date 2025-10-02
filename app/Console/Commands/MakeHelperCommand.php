<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class MakeHelperCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'make:helper {name}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a new helper class';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $name = $this->argument('name');
        $path = app_path("Helpers/{$name}.php");

        // Créer le dossier Helpers s'il n'existe pas
        if (!File::exists(app_path('Helpers'))) {
            File::makeDirectory(app_path('Helpers'), 0755, true);
            $this->info('Helpers directory created.');
            return Command::SUCCESS;
        }

        // Vérifier si le fichier existe déjà
        if (File::exists($path)) {
            $this->error("Helper {$name} already exists!");
            return Command::FAILURE;
        }

        // Contenu générique du helper
        $content = <<<EOT
<?php

namespace App\Helpers;

class {$name}
{
    /**
     * Create a new helper instance.
     */
    public function __construct()
    {
        //
    }

    // Add your helper methods here
}
EOT;

        // Créer le fichier
        File::put($path, $content);

        $this->info("Helper [app/Helpers/{$name}.php] created successfully!");

        return 0;
    }
}
