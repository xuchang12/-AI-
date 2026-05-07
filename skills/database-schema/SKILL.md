---
name: database-schema
description: Use for database schema, entities, relations, migrations, indexes, users, orders, projects, comments, permissions, and persistence design. Do not use for pure frontend or style-only work.
---

# Skill Goal

Design replaceable, safe database models that can start in SQLite and move to PostgreSQL without changing application concepts.

# When to Use

- User mentions data storage, users, orders, projects, comments, roles, or permissions.
- Backend tasks require persisted entities.
- Validation or review finds missing constraints around data integrity.

# When Not to Use

- The task is a static marketing page with no storage.
- The task is only Tailwind styling.
- The task only asks for route handler shape without persistence.

# Inputs

- Product entities and relationships.
- API requirements and auth model.
- Existing database adapter and schema files.

# Outputs

- Entity list and relationships.
- SQL schema or migration draft.
- Index, uniqueness, and deletion policy notes.

# Workflow

- Identify core entities and ownership.
- Define primary keys, timestamps, unique constraints, and foreign keys.
- Add indexes for lookup paths.
- Flag destructive migrations for human review.

# Safety Rules

- Do not drop or truncate tables automatically.
- Do not write real credentials into schema or seed files.
- Destructive migrations require a risk note and explicit approval.

# Examples

- Trigger: "用户可以收藏作品" -> add users, projects, favorites relationship.
- Trigger: "订单表怎么设计" -> define orders and line items.
- Trigger: "需要 SQLite schema" -> draft SQL tables.
- Do not trigger: "让首页更高级" -> frontend-ui is better.
- Do not trigger: "build 报错" -> bug-fix is better.

# Validation Checklist

- Every table has a primary key and timestamps.
- Foreign keys match ownership and deletion behavior.
- Unique constraints protect business invariants.
- Migration plan avoids destructive default actions.
