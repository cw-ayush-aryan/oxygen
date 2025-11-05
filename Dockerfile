FROM 726616043643.dkr.ecr.ap-south-1.amazonaws.com/node-custom:16.14.2  as build

WORKDIR /app

COPY .npmrc .
COPY package.json .
COPY lerna.json .
COPY docs/package.json ./docs/
COPY packages/core/package.json ./packages/core/
COPY packages/icons/package.json ./packages/icons/
COPY packages/theme/package.json ./packages/theme/
COPY packages/native/package.json ./packages/native/
COPY packages/babel-plugin-transform-theme-classes/package.json ./packages/babel-plugin-transform-theme-classes/
COPY packages/babel-plugin-render-client-as-server/package.json ./packages/babel-plugin-render-client-as-server/
COPY packages/babel-plugin-react-amp/package.json ./packages/babel-plugin-react-amp/
COPY packages/hash/package.json ./packages/hash/
COPY packages/transform-css-files/package.json ./packages/transform-css-files/
COPY packages/zeplin-oxygen/package.json ./packages/zeplin-oxygen/

# Install app dependencies
RUN npm set progress=false && npm set unsafe-perm=true
RUN npm install

COPY . .

# Run `bootstrap` after copying files to generate packages' build files
RUN npm run bootstrap && npm run build:docs && npm run build:docs:ct && npm run build:docs:mo && npm run build:storybook && npm run build:storybook:mobility && npm run build:storybook:cartrade

FROM 726616043643.dkr.ecr.ap-south-1.amazonaws.com/nginx:1.19.1-alpine-multi-platform

COPY --from=build /app/.out /usr/share/nginx/html
COPY --from=build /app/.out-mobility /usr/share/nginx/html/mobility
COPY --from=build /app/.out-cartrade /usr/share/nginx/html/cartrade
COPY --from=build /app/docs/out /usr/share/nginx/html/docs
COPY --from=build /app/docs/out-mobility /usr/share/nginx/html/docs/mobility
COPY --from=build /app/docs/out-cartrade /usr/share/nginx/html/docs/cartrade
