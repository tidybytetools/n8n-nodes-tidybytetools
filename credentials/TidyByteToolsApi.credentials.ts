import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class TidyByteToolsApi implements ICredentialType {
	name = 'tidyByteToolsApi';

	displayName = 'Tidy Byte Tools API';

	icon: Icon = {
		light: 'file:../icons/tidybytetools.svg',
		dark: 'file:../icons/tidybytetools.dark.svg',
	};

	documentationUrl =
		'https://github.com/tidybytetools/n8n-nodes-tidybytetools?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description:
				'Free key from POST https://api.tidybytetools.com/keys. It raises your limit from 50 to 200 calls a day.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-Api-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.tidybytetools.com',
			url: '/v1/probe',
			method: 'GET',
		},
	};
}
