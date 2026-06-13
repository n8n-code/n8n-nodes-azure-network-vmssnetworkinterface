import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureNetworkVmssnetworkinterface implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Network Vmssnetworkinterface',
                name: 'N8nDevAzureNetworkVmssnetworkinterface',
                icon: { light: 'file:./azure-network-vmssnetworkinterface.png', dark: 'file:./azure-network-vmssnetworkinterface.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Network Management API manages network resources via RESTful web services.',
                defaults: { name: 'Azure Network Vmssnetworkinterface' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureNetworkVmssnetworkinterfaceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
