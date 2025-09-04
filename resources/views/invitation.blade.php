<!DOCTYPE html>
<html>
<head>
    <title>Invitation</title>
</head>
<body>
    <h1>Bonjour {{ $user->name }},</h1>
    <p>Vous avez été invité à rejoindre notre plateforme.</p>
    <p>Utilisez le lien ci-dessous pour configurer votre compte :</p>
    <a href="{{ env('FRONTEND_URL') }}/first-login?token={{ $user->invitation_token }}">
        Cliquez ici pour configurer votre compte
    </a>
    <p>Ce lien est à usage unique.</p>
</body>
</html>
