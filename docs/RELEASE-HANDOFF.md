# Передача релиза GOD Mode

При конфликте с [аудитом Димы](RELEASE-HANDOFF-2026-12-20.md) действует решение
владельца GOD Mode. Подготовка — по [экспорту CI](../DEPLOY-FROM-GITHUB.md),
выкладка оператором — по [DEPLOY.md](../DEPLOY.md).

- Выпуск может превышать старый лимит аудита. Укажи фактический размер ZIP и
  распакованного сайта, нужное место, лимиты и типы файлов у оператора.
- Публичные URL и клиентский ключ Supabase могут храниться в Actions Variables
  и браузерной сборке. Приватные ключи и пароли держи в закрытом хранилище.
- С сайта раздаются два APK с прежней подписью, `arm64-v8a` и `x86_64`.
  Основная запись Android-манифеста указывает на ARM64. Setup может быть без
  Authenticode. Пакет Microsoft Store идёт через отдельный канал.

Сверь текущий `/version.json` и выпуск, который заменяет заявка. Если метка
содержит `.dirty`, зафиксируй изменённые входные файлы. Укажи владельца для
отложенных проверок и серверных изменений. В запросе приведи:

```yaml
status: ready for intake or blocked
project:
domain:
production_base:
branch:
commit:
comparison:
changes:
replaces:
site_version:
android:
windows:
ci:
attempt:
artifact:
artifact_name:
expiry_utc:
zip_sha256:
zip_bytes:
export:
files: # Each entry includes path, purpose, bytes, SHA-256 and signature status.
checks:
hosting_changes:
external_changes:
recovery:
after_publication:
blockers:
```
