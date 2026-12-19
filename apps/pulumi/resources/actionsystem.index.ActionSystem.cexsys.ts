import * as actionsystem from '@sargonpiraev/shared/pulumi-actionsystem'

export const system = new actionsystem.ActionSystem('cexsys', {
  name: 'cexsys',
  category: 'work',
  github: {
    owner: 'sargonpiraev',
    repository: 'cexsys',
  },
  task: {
    provider: 'google-tasks',
    kind: 'task-list',
    mode: 'create',
  },
})
