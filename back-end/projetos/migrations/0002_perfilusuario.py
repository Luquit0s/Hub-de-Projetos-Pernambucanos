from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


def criar_perfis_existentes(apps, schema_editor):
    app_label, model_name = settings.AUTH_USER_MODEL.split('.')
    User = apps.get_model(app_label, model_name)
    PerfilUsuario = apps.get_model('projetos', 'PerfilUsuario')
    database = schema_editor.connection.alias
    PerfilUsuario.objects.using(database).bulk_create(
        [
            PerfilUsuario(user_id=user_id)
            for user_id in User.objects.using(database).values_list('pk', flat=True)
        ],
        ignore_conflicts=True,
        batch_size=500,
    )


class Migration(migrations.Migration):

    dependencies = [
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
        ('projetos', '0001_initial'),
    ]

    operations = [
        migrations.CreateModel(
            name='PerfilUsuario',
            fields=[
                (
                    'id',
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name='ID',
                    ),
                ),
                ('area_atuacao', models.CharField(blank=True, max_length=255)),
                ('localizacao', models.CharField(blank=True, max_length=255)),
                ('telefone', models.CharField(blank=True, max_length=50)),
                ('site', models.CharField(blank=True, max_length=255)),
                ('sobre', models.TextField(blank=True)),
                (
                    'user',
                    models.OneToOneField(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name='perfil',
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
            ],
        ),
        migrations.RunPython(
            criar_perfis_existentes,
            migrations.RunPython.noop,
        ),
    ]
