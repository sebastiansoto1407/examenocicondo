# Examen OCI: React, Docker y GitHub Actions

Este proyecto publica una página React con un pipeline de GitHub Actions. Los cambios en `dev` ejecutan una prueba, compilan la página y construyen una imagen Docker. Al integrar en `main`, el pipeline publica la imagen en Docker Hub y la despliega con Docker Compose en OCI.

## Parte 1: ejecutar y probar en local

```powershell
cd C:\Users\hp\Documents\visualcode\examenocicondo
npm ci --prefix frontend
npm test --prefix frontend
npm run build --prefix frontend
docker compose up --build -d
```

La página local está en http://127.0.0.1:8080 y la comprobación de salud en http://127.0.0.1:8080/health.

## Parte 2: infraestructura OCI

Se reutiliza la VM `ubuntu-web-estatica` de la práctica anterior para conservar su página en el puerto 80. Terraform administra únicamente la regla de entrada TCP 8081 en el NSG existente. No crea ni borra la VM anterior. Esta VM `VM.Standard.E2.2` puede consumir créditos de OCI mientras esté encendida.

```powershell
cd infra
terraform init
terraform fmt -check
terraform validate
terraform plan
terraform apply
terraform output public_ip
```

`infra/terraform.tfvars` contiene los OCID y la ruta de la clave API local; está excluido de Git. La VM debe estar encendida para aceptar SSH y servir la página. OCI puede devolver `Out of host capacity` al iniciar una VM detenida; en ese caso hay que volver a intentar cuando haya capacidad.

## Parte 3: ramas y GitHub Actions

Trabaja en `dev`, sube los cambios y revisa la prueba automática. Integra `dev` en `main` para publicar y desplegar. El workflow está en [deploy.yml](.github/workflows/deploy.yml).

Configura estos secretos del repositorio en GitHub antes de integrar en `main`:

| Secreto | Contenido |
| --- | --- |
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub, `sotofreakin` |
| `DOCKERHUB_TOKEN` | Token de Docker Hub con permiso de escritura |
| `OCI_HOST` | IP pública de la VM |
| `OCI_SSH_KEY` | Clave privada SSH que corresponde a la clave pública de la VM |

La clave privada de la API OCI y la clave privada SSH permanecen fuera del repositorio. Nunca se agregan a commits.

## Parte 4: publicación y resultado

La imagen se publica en [Docker Hub](https://hub.docker.com/r/sotofreakin/examen-oci-react) con las etiquetas `latest` y el SHA del commit. La página se sirve en `http://IP_PUBLICA:8081/`. El resumen del job `Actualizar VM de Oracle Cloud` muestra la IP, la URL y la etiqueta publicada; el job falla si `/health` no responde.
