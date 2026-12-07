from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from projetos.models import PerfilUsuario


User = get_user_model()


class PerfilUsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = PerfilUsuario
        fields = (
            'area_atuacao',
            'localizacao',
            'telefone',
            'site',
            'sobre',
            'compartilhar_contato',
        )


class ContatoSerializer(serializers.ModelSerializer):
    nome = serializers.SerializerMethodField()
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.CharField(source='user.email', read_only=True)

    class Meta:
        model = PerfilUsuario
        fields = (
            'nome',
            'username',
            'email',
            'area_atuacao',
            'localizacao',
            'telefone',
            'site',
        )

    def get_nome(self, obj):
        nome_completo = f'{obj.user.first_name} {obj.user.last_name}'.strip()
        return nome_completo or obj.user.username


def salvar_perfil(user, dados):
    try:
        perfil = user.perfil
    except PerfilUsuario.DoesNotExist:
        perfil = PerfilUsuario(user=user)
    for campo, valor in dados.items():
        setattr(perfil, campo, valor)
    perfil.save()


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=False,
        min_length=8,
    )
    perfil = PerfilUsuarioSerializer(required=False)

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'password',
            'perfil',
        )
        read_only_fields = ('id',)

    def validate_password(self, value):
        validate_password(value, self.instance)
        return value

    def validate(self, attrs):
        if self.instance is None and not attrs.get('password'):
            raise serializers.ValidationError(
                {'password': 'Este campo é obrigatório.'}
            )
        return attrs

    def create(self, validated_data):
        perfil_data = validated_data.pop('perfil', {})
        user = User.objects.create_user(**validated_data)
        salvar_perfil(user, perfil_data)
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        perfil_data = validated_data.pop('perfil', None)
        for field, value in validated_data.items():
            setattr(instance, field, value)
        if password:
            instance.set_password(password)
        instance.save()
        if perfil_data is not None:
            salvar_perfil(instance, perfil_data)
        return instance
