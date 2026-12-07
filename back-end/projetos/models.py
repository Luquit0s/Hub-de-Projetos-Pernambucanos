from django.conf import settings
from django.db import models


class Projeto(models.Model):
    titulo = models.CharField(max_length=255)
    descricao = models.TextField()
    tecnologias = models.TextField()
    link_repositorio = models.URLField()
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='projetos',
    )
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-criado_em']

    def __str__(self):
        return self.titulo


class PerfilUsuario(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='perfil',
    )
    area_atuacao = models.CharField(max_length=255, blank=True)
    localizacao = models.CharField(max_length=255, blank=True)
    telefone = models.CharField(max_length=50, blank=True)
    site = models.CharField(max_length=255, blank=True)
    sobre = models.TextField(blank=True)
    compartilhar_contato = models.BooleanField(default=False)
