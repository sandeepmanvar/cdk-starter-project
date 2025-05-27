import * as cdk from "aws-cdk-lib";
import { Bucket } from "aws-cdk-lib/aws-s3";

export class PhotosStack extends cdk.Stack {
  private stackSuffix: string;
  
  constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.initStackSuffix();

    const photosBucket = new Bucket(this, 'PhotosBucket', {
        bucketName: `photos-bucket-${this.stackSuffix}`,
    })

    new cdk.CfnOutput(this, 'photos-bucket', {
      value: photosBucket.bucketArn,
      exportName: 'photos-bucket',
    })
  }

  private initStackSuffix() {
    const shortStackId = cdk.Fn.select(2, cdk.Fn.split('/', this.stackId));
    this.stackSuffix = cdk.Fn.select(4, cdk.Fn.split('-', shortStackId));
  }
}