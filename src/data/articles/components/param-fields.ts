import { bn, h2, p, bullet, codeBlock, callout, paramField, responseField, accordion } from '../../blocks';

export const paramFieldsArticle = {
  id: 'param-fields',
  title: 'Param & Response Fields',
  slug: 'param-fields',
  excerpt: 'API parameter and response field blocks with type badges, required indicators, and inline descriptions.',
  category_id: 'components',
  is_published: true,
  display_order: 8,
  sidebar_title: 'Param & Response Fields' as string | null,
  icon: 'hugeicons:settings-02' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Param Field and Response Field blocks are designed for API reference documentation. They render a field name, type badge, required indicator, and description in a consistent format.'),

    h2('Param Field — live example'),
    paramField('email', 'string', true, 'The user\'s email address. Must be a valid email format. Used as the primary login identifier.'),
    paramField('password', 'string', true, 'The user\'s password. Minimum 8 characters. Stored as a bcrypt hash — never stored in plain text.'),
    paramField('name', 'string', false, 'The user\'s display name. Shown in the dashboard and emails. Defaults to the email prefix if not provided.'),
    paramField('role', 'enum', false, 'The user\'s role. One of: admin, member, viewer. Defaults to member.'),

    h2('Response Field — live example'),
    responseField('id', 'string', true, 'Unique identifier for the user. Format: usr_xxxxxxxxxxxxxxxx.'),
    responseField('email', 'string', true, 'The user\'s email address.'),
    responseField('created_at', 'string', true, 'ISO 8601 timestamp of when the user was created.'),
    responseField('updated_at', 'string', false, 'ISO 8601 timestamp of the last update. Null if never updated.'),

    h2('Usage'),
    codeBlock(
      `import { bn, paramField, responseField } from '../../blocks';

content: bn([
  // Request parameters
  paramField(
    'email',      // field name
    'string',     // type
    true,         // required
    'The user\'s email address.'  // description
  ),

  // Response fields
  responseField(
    'id',
    'string',
    true,
    'Unique identifier. Format: usr_xxxxxxxxxxxxxxxx.'
  ),
])`,
      'typescript'
    ),

    h2('Signatures'),
    codeBlock(
      `paramField(
  paramName: string,    // field name shown in orange monospace
  paramType: string,    // type badge — string, number, boolean, object, array, enum
  required: boolean,    // shows a red 'required' badge if true
  description: string   // plain text description
)

responseField(
  fieldName: string,
  fieldType: string,
  required: boolean,
  description: string
)`,
      'typescript'
    ),

    callout('tips', 'Use paramField for request body, query, path, and header parameters. Use responseField for response body fields. The visual style is identical — the distinction is semantic.'),

    accordion('Can I document nested objects?', 'For nested objects, add a paramField for the parent object (type: object) followed by indented paramFields for each nested property. Use the description to note that these are child properties of the parent.'),
    accordion('What type values should I use?', 'Use standard JSON types: string, number, boolean, object, array, null. For enums, use enum and list the allowed values in the description. For custom types, use the type name directly — e.g. User, Timestamp.'),
  ]),
};
