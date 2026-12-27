import { awscdk, github } from 'projen';
import { NodePackageManager } from 'projen/lib/javascript';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Kazuho CryerShinozuka',
  authorAddress: 'malaysia.cryer@gmail.com',
  cdkVersion: '2.197.0',
  defaultReleaseBranch: 'main',
  githubOptions: {
    pullRequestLintOptions: {
      trigger: github.PullRequestLintTrigger.PULL_REQUEST,
    },
  },
  workflowNodeVersion: '26',
  jsiiVersion: '~6.0.0',
  name: 'cloud-duck',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/badmintoncryer/cloud-duck.git',
  keywords: ['aws', 'cdk', 's3', 'duckdb', 'cognito', 'lambda', 'api-gateway', 'frontend'],
  gitignore: ['*.js', '*.d.ts', '!test/*.snapshot/**/*', '.tmp', '!remix.config.js', '!postcss.config.js'],
  deps: ['@cdklabs/deploy-time-build'],
  description: 'CDK construct for creating an analysis environment using DuckDB for S3 data',
  devDeps: [
    '@aws-cdk/integ-runner@2.197.2',
    '@aws-cdk/integ-tests-alpha@2.197.0-alpha.0',
    '@aws-sdk/client-s3',
    '@types/aws-lambda',
    'esbuild',
  ],
  excludeTypescript: ['frontend/**/*.ts', 'test/.*.snapshot/**/*'],
  packageManager: NodePackageManager.PNPM,
  tsconfig: {
    exclude: ['frontend/**/*', 'test/*.snapshot/**/*', 'node_modules'],
  },
  tsconfigDev: {
    // projen now emits this as test/tsconfig.json, so the globs are relative to test/
    exclude: ['*.snapshot/**/*', 'node_modules'],
  },
  eslint: true,
  eslintOptions: {
    dirs: ['src'],
    ignorePatterns: ['*.js', '*.d.ts', 'node_modules/', '*.generated.ts', 'coverage', 'test/*.snapshot/**/*'],
  },
  releaseToNpm: true,
  packageName: 'cloud-duck',
  npmTrustedPublishing: true,
  publishToPypi: {
    distName: 'cloud-duck',
    module: 'cloud_duck',
    trustedPublishing: true,
  },
});
project.projectBuild.compileTask.prependExec('npm ci && npm run build', {
  cwd: 'lambda/duckdb',
});
project.projectBuild.testTask.exec(
  'pnpm tsc -p test/tsconfig.json --noEmit false --outDir . && pnpm integ-runner',
);
project.synth();
