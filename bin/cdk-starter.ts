#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { PhotosStack } from '../lib/photos-stack';
import { PhotosHandlerStack } from '../lib/photos-handler-stack';
import { BucketTagger } from './bucket-tagger';

const app = new cdk.App();
const photosStack = new PhotosStack(app, 'PhotosStack');
new PhotosHandlerStack(app, 'PhotosHandlerStack', {
    targetBucketArn: photosStack.photosBucketArn,
});

const tagger = new BucketTagger('Environment', 'Dev');
cdk.Aspects.of(app).add(tagger);