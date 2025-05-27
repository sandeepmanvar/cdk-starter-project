import * as cdk from "aws-cdk-lib";
import { Bucket, CfnBucket } from "aws-cdk-lib/aws-s3";
import { Construct } from "constructs";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

class L3Bucket extends Construct {
  constructor(scope: Construct, id: string, expiration: number) {
    super(scope, id);

    new Bucket(this, id, {
      lifecycleRules: [
        {
          expiration: cdk.Duration.days(expiration),
        },
      ],
    });
  }
}

export class CdkStarterStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create an s3 bucket with L1 Construct
    new CfnBucket(this, "MyL1Bucket", {
      lifecycleConfiguration: {
        rules: [
          {
            expirationInDays: 3,
            status: "Enabled",
          },
        ],
      },
    });

    // Create a parameter for the duration
    const duration = new cdk.CfnParameter(this, "duration", {
      default: 3,
      type: "Number",
      minValue: 1,
      maxValue: 6,
    });

    // Create an s3 bucket with L2 construct
    const myL2Bucket = new Bucket(this, "MyL2Bucket", {
      lifecycleRules: [
        {
          expiration: cdk.Duration.days(duration.valueAsNumber),
        },
      ],
    });

    // Create an s3 bucket with L3 construct
    new L3Bucket(this, "MyL3Bucket", 3);

    new cdk.CfnOutput(this, "L2BucketName", {
      value: myL2Bucket.bucketName,
    });
  }
}
