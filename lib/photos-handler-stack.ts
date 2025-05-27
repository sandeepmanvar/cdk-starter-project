import * as cdk from "aws-cdk-lib";
import { Fn } from "aws-cdk-lib";
import {Function as LambdaFunction, Runtime, Code} from "aws-cdk-lib/aws-lambda"

interface PhotosHandlerStackProps extends cdk.StackProps {
  targetBucketArn: string;
}

export class PhotosHandlerStack extends cdk.Stack {
  constructor(scope: cdk.App, id: string, props: PhotosHandlerStackProps) {
    super(scope, id, props);

    new LambdaFunction(this, 'PhotosHandler', {
      runtime: Runtime.NODEJS_20_X,
      handler: 'index.handler',
      code: Code.fromInline(`
        exports.handler = async (event) => {
          console.log('Hello, World!');
        }
      `),
      environment: {
        TARGET_BUCKET: props.targetBucketArn,
      }
    });
  }
}