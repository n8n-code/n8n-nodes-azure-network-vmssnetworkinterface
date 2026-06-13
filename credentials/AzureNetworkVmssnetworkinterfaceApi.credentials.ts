import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkVmssnetworkinterfaceApi implements ICredentialType {
        name = 'N8nDevAzureNetworkVmssnetworkinterfaceApi';

        displayName = 'Azure Network Vmssnetworkinterface API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkVmssnetworkinterface/azure-network-vmssnetworkinterface.png', dark: 'file:../nodes/AzureNetworkVmssnetworkinterface/azure-network-vmssnetworkinterface.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Vmssnetworkinterface API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
