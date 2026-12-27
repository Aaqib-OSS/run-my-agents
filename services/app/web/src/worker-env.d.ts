// Files the Worker bundles as binary modules (the Data rule in wrangler.toml).
declare module "*.gif" {
	const data: ArrayBuffer;
	export default data;
}
declare module "*.jpg" {
	const data: ArrayBuffer;
	export default data;
}
declare module "*.png" {
	const data: ArrayBuffer;
	export default data;
}
declare module "*.woff2" {
	const data: ArrayBuffer;
	export default data;
}
declare module "*.bin" {
	const data: ArrayBuffer;
	export default data;
}
