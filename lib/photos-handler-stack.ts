import * as cdk from "aws-cdk-lib";
import { Fn } from "aws-cdk-lib";
import {Function as LambdaFunction, Runtime, Code} from "aws-cdk-lib/aws-lambda"

export class PhotosHandlerStack extends cdk.Stack {
  

  constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const targetBucket = Fn.importValue('photos-bucket')

    new LambdaFunction(this, 'PhotosHandler', {
      runtime: Runtime.NODEJS_20_X,
      handler: 'index.handler',
      code: Code.fromInline(`
        exports.handler = async (event) => {
          console.log('Hello, World!');
        }
      `),
      environment: {
        TARGET_BUCKET: targetBucket,
      }
    });
  }
}