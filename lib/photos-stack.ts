import * as cdk from "aws-cdk-lib";
import { Bucket } from "aws-cdk-lib/aws-s3";

export class PhotosStack extends cdk.Stack {
  private stackSuffix: string;
  public readonly photosBucketArn: string;
  
  constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.initStackSuffix();

    const photosBucket = new Bucket(this, 'PhotosBucket', {
        bucketName: `photos-bucket-${this.stackSuffix}`,
    })
    this.photosBucketArn = photosBucket.bucketArn;
  }

  private initStackSuffix() {
    const shortStackId = cdk.Fn.select(2, cdk.Fn.split('/', this.stackId));
    this.stackSuffix = cdk.Fn.select(4, cdk.Fn.split('-', shortStackId));
  }
}