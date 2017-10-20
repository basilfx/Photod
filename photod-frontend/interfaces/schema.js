/* @flow */

declare type GraphQLResponseRoot = {
  data?: Query | Mutation;
  errors?: Array<GraphQLResponseError>;
}

declare type GraphQLResponseError = {
  message: string;            // Required for all errors
  locations?: Array<GraphQLResponseErrorLocation>;
  [propName: string]: any;    // 7.2.2 says 'GraphQL servers may provide additional entries to error'
}

declare type GraphQLResponseErrorLocation = {
  line: number;
  column: number;
}

declare type Query = {
  /** The ID of the object */
  node: ?Node;
  /** The ID of the object */
  mediaFile: ?MediaFileType;
  mediaFiles: ?MediaFileTypeConnection;
  /** The ID of the object */
  tag: ?TagType;
  tags: ?TagTypeConnection;
  faces: ?FaceTypeConnection;
  /** The ID of the object */
  person: ?PersonType;
  persons: ?PersonTypeConnection;
  /** The ID of the object */
  album: ?AlbumType;
  albums: ?AlbumTypeConnection;
  /** The ID of the object */
  directory: ?DirectoryType;
  directories: ?DirectoryTypeConnection;
  shares: ?ShareTypeConnection;
  jobs: ?JobTypeConnection;
  me: ?UserType;
}

/**
  An object with an ID
*/
declare type Node = MediaFileType | DirectoryType | AlbumType | TagType | FaceType | PersonType | TextType | PaletteType | LocationType | ShareType | UserType | ThumbnailType | FilmstripType | JobType;

declare type MediaFileType = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  path: string;
  mimeType: string;
  digest: string;
  version: number;
  name: ?string;
  directory: ?DirectoryType;
  albums: ?AlbumTypeConnection;
  tags: ?TagTypeConnection;
  fileSize: ?number;
  width: ?number;
  height: ?number;
  aspectRatio: ?number;
  duration: ?number;
  orientation: ?number;
  flip: ?boolean;
  recorded: ?any;
  faces: ?FaceTypeConnection;
  texts: ?TextTypeConnection;
  palette: ?PaletteTypeConnection;
  locations: ?LocationTypeConnection;
  shared: ?ShareTypeConnection;
  thumbnails: ?ThumbnailTypeConnection;
  filmstrips: ?FilmstripTypeConnection;
  url: ?string;
  facesCount: ?number;
  locationsCount: ?number;
  starred: ?boolean;
}

declare type DirectoryType = {
  /** The ID of the object. */
  id: string;
  path: string;
  depth: number;
  numchild: number;
  fullPath: string;
  name: string;
  mediaFiles: ?MediaFileTypeConnection;
  children: ?DirectoryTypeConnection;
  childrenCount: ?number;
  totalChildrenCount: ?number;
  mediaFilesCount: ?number;
  totalMediaFilesCount: ?number;
}

declare type MediaFileTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<MediaFileTypeEdge>;
}

declare type PageInfo = {
  /** When paginating forwards, are there more items? */
  hasNextPage: boolean;
  /** When paginating backwards, are there more items? */
  hasPreviousPage: boolean;
  /** When paginating backwards, the cursor to continue. */
  startCursor: ?string;
  /** When paginating forwards, the cursor to continue. */
  endCursor: ?string;
}

declare type MediaFileTypeEdge = {
  /** The item at the end of the edge */
  node: ?MediaFileType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type DirectoryTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<DirectoryTypeEdge>;
}

declare type DirectoryTypeEdge = {
  /** The item at the end of the edge */
  node: ?DirectoryType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type AlbumTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<AlbumTypeEdge>;
}

declare type AlbumTypeEdge = {
  /** The item at the end of the edge */
  node: ?AlbumType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type AlbumType = {
  /** The ID of the object. */
  id: string;
  path: string;
  depth: number;
  numchild: number;
  created: any;
  modified: any;
  name: string;
  mediaFiles: ?MediaFileTypeConnection;
  children: ?AlbumTypeConnection;
  childrenCount: ?number;
  totalChildrenCount: ?number;
  mediaFilesCount: ?number;
  totalMediaFilesCount: ?number;
}

declare type TagTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<TagTypeEdge>;
}

declare type TagTypeEdge = {
  /** The item at the end of the edge */
  node: ?TagType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type TagType = {
  /** The ID of the object. */
  id: string;
  label: string;
  mediaFiles: ?MediaFileTypeConnection;
}

declare type FaceTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<FaceTypeEdge>;
}

declare type FaceTypeEdge = {
  /** The item at the end of the edge */
  node: ?FaceType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type FaceType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  path: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  person: ?PersonType;
  isConfirmed: boolean;
  isIgnored: boolean;
  isManual: boolean;
}

declare type PersonType = {
  /** The ID of the object. */
  id: string;
  name: string;
  faces: ?FaceTypeConnection;
  facesCount: ?number;
}

declare type TextTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<TextTypeEdge>;
}

declare type TextTypeEdge = {
  /** The item at the end of the edge */
  node: ?TextType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type TextType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  content: string;
  confidence: number;
}

declare type PaletteTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<PaletteTypeEdge>;
}

declare type PaletteTypeEdge = {
  /** The item at the end of the edge */
  node: ?PaletteType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type PaletteType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  color: string;
  prominence: number;
  classifiedColor: string;
}

declare type LocationTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<LocationTypeEdge>;
}

declare type LocationTypeEdge = {
  /** The item at the end of the edge */
  node: ?LocationType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type LocationType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  geocode: ?string;
  latitude: ?string;
  longitude: ?string;
}

declare type ShareTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<ShareTypeEdge>;
}

declare type ShareTypeEdge = {
  /** The item at the end of the edge */
  node: ?ShareType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type ShareType = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  mediaFile: MediaFileType;
  user: UserType;
  data: ?string;
  token: string;
  views: number;
  expires: ?any;
  url: ?string;
}

declare type UserType = {
  /** The ID of the object. */
  id: string;
  lastLogin: ?any;
  /** Designates that this user has all permissions without explicitly assigning them. */
  isSuperuser: boolean;
  /** Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only. */
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  /** Designates whether the user can log into this admin site. */
  isStaff: boolean;
  /** Designates whether this user should be treated as active. Unselect this instead of deleting accounts. */
  isActive: boolean;
  dateJoined: any;
  shared: ?ShareTypeConnection;
}

declare type ThumbnailTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<ThumbnailTypeEdge>;
}

declare type ThumbnailTypeEdge = {
  /** The item at the end of the edge */
  node: ?ThumbnailType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type ThumbnailType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  path: string;
  mimeType: string;
  width: number;
  height: number;
  quality: number;
  fileSize: ?number;
  url: ?string;
}

declare type FilmstripTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<FilmstripTypeEdge>;
}

declare type FilmstripTypeEdge = {
  /** The item at the end of the edge */
  node: ?FilmstripType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type FilmstripType = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFileType;
  path: string;
  mimeType: string;
  frames: number;
  width: number;
  height: number;
  quality: number;
  fileSize: ?number;
  url: ?string;
}

declare type PersonTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<PersonTypeEdge>;
}

declare type PersonTypeEdge = {
  /** The item at the end of the edge */
  node: ?PersonType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type JobTypeConnection = {
  pageInfo: PageInfo;
  edges: Array<JobTypeEdge>;
}

declare type JobTypeEdge = {
  /** The item at the end of the edge */
  node: ?JobType;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type JobType = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  title: string;
  state: JobState;
  items: ?number;
  progress: ?number;
}

declare type JobState = "BUSY" | "DONE";

declare type Mutation = {
  search: ?Search;
  star: ?Star;
  view: ?View;
}

declare type Search = {
  results: ?Array<SearchResultType>;
}

declare type SearchResultType = {
  description: ?string;
  model: ?string;
  result: ?SearchResultObjectType;
  score: ?number;
  text: ?string;
}

declare type SearchResultObjectType = AlbumType | DirectoryType | MediaFileType | PersonType | TagType;

declare type Star = {
  star: ?boolean;
}

declare type View = {
  count: ?number;
}