# REDCAT - Корпоративный сайт

Этот проект - корпоративный сайт REDCAT, построенный на Next.js с использованием TypeScript.

## Что нужно для работы

- **Node.js** версии 24.12.0 (или новее)
- **Yarn** версии 1.22.22 (или новее)

## Как запустить проект

### 1. Установите зависимости

Откройте терминал в папке проекта и выполните:

```bash
yarn install
```

Эта команда установит все необходимые библиотеки для работы проекта.

### 2. Запустите проект

После установки зависимостей выполните:

```bash
yarn dev
```

Проект откроется в браузере по адресу: [http://localhost:3000](http://localhost:3000)

## Основные команды

- `yarn dev` - запустить проект для разработки
- `yarn build` - собрать проект для продакшена
- `yarn start` - запустить собранный проект
- `yarn lint` - проверить код на ошибки
- `yarn lint:fix` - автоматически исправить ошибки линтера
- `yarn format` - отформатировать код
- `yarn type-check` - проверить типы TypeScript
- `yarn storybook` - запустить Storybook (инструмент для просмотра компонентов)

## Структура проекта

Проект использует архитектуру Feature-Sliced Design (FSD). Основные папки:

- `src/app/` - страницы и настройки приложения
- `src/widgets/` - крупные блоки интерфейса
- `src/features/` - функции и сценарии использования
- `src/entities/` - бизнес-сущности (пользователи, объекты и т.д.)
- `src/shared/` - общие компоненты и утилиты
  - `ui/` - базовые UI компоненты (кнопки, формы и т.д.)
  - `lib/` - вспомогательные функции
  - `api/` - настройки для работы с API
  - `config/` - конфигурация проекта

## Работа с SVG

В проекте можно импортировать SVG файлы как React компоненты:

```tsx
import Icon from "@/shared/assets/icons/icon.svg";

function MyComponent() {
  return <Icon width={24} height={24} />;
}
```

## Storybook

Storybook позволяет просматривать и тестировать компоненты отдельно от всего приложения.

Запуск Storybook:
```bash
yarn storybook
```

Storybook откроется по адресу: [http://localhost:6006](http://localhost:6006)

## Технологии

- **Next.js 16** - фреймворк для React
- **React 19** - библиотека для создания интерфейсов
- **TypeScript** - язык программирования с типами
- **Sass** - препроцессор для стилей
- **ESLint** - проверка качества кода
- **Prettier** - форматирование кода

## Важные правила

- Все функции должны иметь явные типы возвращаемых значений
- Нельзя использовать `any` в коде
- Соблюдайте структуру FSD при создании новых компонентов
- Перед коммитом запускайте `yarn lint:fix` и `yarn format`
=======
# frontend



## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

* [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
* [Add files using the command line](https://docs.gitlab.com/topics/git/add_files/#add-files-to-a-git-repository) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin https://gitlab.com/red-cat/students/redcat-cms/frontend.git
git branch -M main
git push -uf origin main
```

## Integrate with your tools

* [Set up project integrations](https://gitlab.com/red-cat/students/redcat-cms/frontend/-/settings/integrations)

## Collaborate with your team

* [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
* [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
* [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
* [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
* [Set auto-merge](https://docs.gitlab.com/user/project/merge_requests/auto_merge/)

## Test and Deploy

Use the built-in continuous integration in GitLab.

* [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/)
* [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
* [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
* [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
* [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)