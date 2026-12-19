import project from '@sargonpiraev/shared/eslint-config/project'

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/.pulumi/**',
      '**/lib/**',
      '**/deploy/**',
      '**/package-lock.json',
      'apps/pulumi/**',
    ],
  },
  ...project,
]
