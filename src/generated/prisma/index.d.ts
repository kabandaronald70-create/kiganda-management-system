
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Student
 * 
 */
export type Student = $Result.DefaultSelection<Prisma.$StudentPayload>
/**
 * Model TeacherAssignment
 * 
 */
export type TeacherAssignment = $Result.DefaultSelection<Prisma.$TeacherAssignmentPayload>
/**
 * Model Assessment
 * 
 */
export type Assessment = $Result.DefaultSelection<Prisma.$AssessmentPayload>
/**
 * Model GradingScale
 * 
 */
export type GradingScale = $Result.DefaultSelection<Prisma.$GradingScalePayload>
/**
 * Model GradeBand
 * 
 */
export type GradeBand = $Result.DefaultSelection<Prisma.$GradeBandPayload>
/**
 * Model Mark
 * 
 */
export type Mark = $Result.DefaultSelection<Prisma.$MarkPayload>
/**
 * Model Attendance
 * 
 */
export type Attendance = $Result.DefaultSelection<Prisma.$AttendancePayload>
/**
 * Model FeePayment
 * 
 */
export type FeePayment = $Result.DefaultSelection<Prisma.$FeePaymentPayload>
/**
 * Model FeeAssessment
 * 
 */
export type FeeAssessment = $Result.DefaultSelection<Prisma.$FeeAssessmentPayload>
/**
 * Model AcademicYear
 * 
 */
export type AcademicYear = $Result.DefaultSelection<Prisma.$AcademicYearPayload>
/**
 * Model AcademicTerm
 * 
 */
export type AcademicTerm = $Result.DefaultSelection<Prisma.$AcademicTermPayload>
/**
 * Model AcademicCalendarAudit
 * 
 */
export type AcademicCalendarAudit = $Result.DefaultSelection<Prisma.$AcademicCalendarAuditPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.student`: Exposes CRUD operations for the **Student** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Students
    * const students = await prisma.student.findMany()
    * ```
    */
  get student(): Prisma.StudentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.teacherAssignment`: Exposes CRUD operations for the **TeacherAssignment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TeacherAssignments
    * const teacherAssignments = await prisma.teacherAssignment.findMany()
    * ```
    */
  get teacherAssignment(): Prisma.TeacherAssignmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assessment`: Exposes CRUD operations for the **Assessment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Assessments
    * const assessments = await prisma.assessment.findMany()
    * ```
    */
  get assessment(): Prisma.AssessmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gradingScale`: Exposes CRUD operations for the **GradingScale** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GradingScales
    * const gradingScales = await prisma.gradingScale.findMany()
    * ```
    */
  get gradingScale(): Prisma.GradingScaleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gradeBand`: Exposes CRUD operations for the **GradeBand** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GradeBands
    * const gradeBands = await prisma.gradeBand.findMany()
    * ```
    */
  get gradeBand(): Prisma.GradeBandDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mark`: Exposes CRUD operations for the **Mark** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Marks
    * const marks = await prisma.mark.findMany()
    * ```
    */
  get mark(): Prisma.MarkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.attendance`: Exposes CRUD operations for the **Attendance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Attendances
    * const attendances = await prisma.attendance.findMany()
    * ```
    */
  get attendance(): Prisma.AttendanceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.feePayment`: Exposes CRUD operations for the **FeePayment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FeePayments
    * const feePayments = await prisma.feePayment.findMany()
    * ```
    */
  get feePayment(): Prisma.FeePaymentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.feeAssessment`: Exposes CRUD operations for the **FeeAssessment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FeeAssessments
    * const feeAssessments = await prisma.feeAssessment.findMany()
    * ```
    */
  get feeAssessment(): Prisma.FeeAssessmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.academicYear`: Exposes CRUD operations for the **AcademicYear** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AcademicYears
    * const academicYears = await prisma.academicYear.findMany()
    * ```
    */
  get academicYear(): Prisma.AcademicYearDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.academicTerm`: Exposes CRUD operations for the **AcademicTerm** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AcademicTerms
    * const academicTerms = await prisma.academicTerm.findMany()
    * ```
    */
  get academicTerm(): Prisma.AcademicTermDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.academicCalendarAudit`: Exposes CRUD operations for the **AcademicCalendarAudit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AcademicCalendarAudits
    * const academicCalendarAudits = await prisma.academicCalendarAudit.findMany()
    * ```
    */
  get academicCalendarAudit(): Prisma.AcademicCalendarAuditDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Student: 'Student',
    TeacherAssignment: 'TeacherAssignment',
    Assessment: 'Assessment',
    GradingScale: 'GradingScale',
    GradeBand: 'GradeBand',
    Mark: 'Mark',
    Attendance: 'Attendance',
    FeePayment: 'FeePayment',
    FeeAssessment: 'FeeAssessment',
    AcademicYear: 'AcademicYear',
    AcademicTerm: 'AcademicTerm',
    AcademicCalendarAudit: 'AcademicCalendarAudit'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "student" | "teacherAssignment" | "assessment" | "gradingScale" | "gradeBand" | "mark" | "attendance" | "feePayment" | "feeAssessment" | "academicYear" | "academicTerm" | "academicCalendarAudit"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Student: {
        payload: Prisma.$StudentPayload<ExtArgs>
        fields: Prisma.StudentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findFirst: {
            args: Prisma.StudentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findMany: {
            args: Prisma.StudentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          create: {
            args: Prisma.StudentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          createMany: {
            args: Prisma.StudentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          delete: {
            args: Prisma.StudentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          update: {
            args: Prisma.StudentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          upsert: {
            args: Prisma.StudentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          aggregate: {
            args: Prisma.StudentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudent>
          }
          groupBy: {
            args: Prisma.StudentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentCountAggregateOutputType> | number
          }
        }
      }
      TeacherAssignment: {
        payload: Prisma.$TeacherAssignmentPayload<ExtArgs>
        fields: Prisma.TeacherAssignmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeacherAssignmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeacherAssignmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          findFirst: {
            args: Prisma.TeacherAssignmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeacherAssignmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          findMany: {
            args: Prisma.TeacherAssignmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>[]
          }
          create: {
            args: Prisma.TeacherAssignmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          createMany: {
            args: Prisma.TeacherAssignmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeacherAssignmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>[]
          }
          delete: {
            args: Prisma.TeacherAssignmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          update: {
            args: Prisma.TeacherAssignmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          deleteMany: {
            args: Prisma.TeacherAssignmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeacherAssignmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeacherAssignmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>[]
          }
          upsert: {
            args: Prisma.TeacherAssignmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherAssignmentPayload>
          }
          aggregate: {
            args: Prisma.TeacherAssignmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeacherAssignment>
          }
          groupBy: {
            args: Prisma.TeacherAssignmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeacherAssignmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeacherAssignmentCountArgs<ExtArgs>
            result: $Utils.Optional<TeacherAssignmentCountAggregateOutputType> | number
          }
        }
      }
      Assessment: {
        payload: Prisma.$AssessmentPayload<ExtArgs>
        fields: Prisma.AssessmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssessmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssessmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          findFirst: {
            args: Prisma.AssessmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssessmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          findMany: {
            args: Prisma.AssessmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          create: {
            args: Prisma.AssessmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          createMany: {
            args: Prisma.AssessmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssessmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          delete: {
            args: Prisma.AssessmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          update: {
            args: Prisma.AssessmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          deleteMany: {
            args: Prisma.AssessmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssessmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssessmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          upsert: {
            args: Prisma.AssessmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          aggregate: {
            args: Prisma.AssessmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssessment>
          }
          groupBy: {
            args: Prisma.AssessmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssessmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssessmentCountArgs<ExtArgs>
            result: $Utils.Optional<AssessmentCountAggregateOutputType> | number
          }
        }
      }
      GradingScale: {
        payload: Prisma.$GradingScalePayload<ExtArgs>
        fields: Prisma.GradingScaleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GradingScaleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GradingScaleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          findFirst: {
            args: Prisma.GradingScaleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GradingScaleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          findMany: {
            args: Prisma.GradingScaleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          create: {
            args: Prisma.GradingScaleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          createMany: {
            args: Prisma.GradingScaleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GradingScaleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          delete: {
            args: Prisma.GradingScaleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          update: {
            args: Prisma.GradingScaleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          deleteMany: {
            args: Prisma.GradingScaleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GradingScaleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GradingScaleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>[]
          }
          upsert: {
            args: Prisma.GradingScaleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradingScalePayload>
          }
          aggregate: {
            args: Prisma.GradingScaleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGradingScale>
          }
          groupBy: {
            args: Prisma.GradingScaleGroupByArgs<ExtArgs>
            result: $Utils.Optional<GradingScaleGroupByOutputType>[]
          }
          count: {
            args: Prisma.GradingScaleCountArgs<ExtArgs>
            result: $Utils.Optional<GradingScaleCountAggregateOutputType> | number
          }
        }
      }
      GradeBand: {
        payload: Prisma.$GradeBandPayload<ExtArgs>
        fields: Prisma.GradeBandFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GradeBandFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GradeBandFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          findFirst: {
            args: Prisma.GradeBandFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GradeBandFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          findMany: {
            args: Prisma.GradeBandFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>[]
          }
          create: {
            args: Prisma.GradeBandCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          createMany: {
            args: Prisma.GradeBandCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GradeBandCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>[]
          }
          delete: {
            args: Prisma.GradeBandDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          update: {
            args: Prisma.GradeBandUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          deleteMany: {
            args: Prisma.GradeBandDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GradeBandUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GradeBandUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>[]
          }
          upsert: {
            args: Prisma.GradeBandUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GradeBandPayload>
          }
          aggregate: {
            args: Prisma.GradeBandAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGradeBand>
          }
          groupBy: {
            args: Prisma.GradeBandGroupByArgs<ExtArgs>
            result: $Utils.Optional<GradeBandGroupByOutputType>[]
          }
          count: {
            args: Prisma.GradeBandCountArgs<ExtArgs>
            result: $Utils.Optional<GradeBandCountAggregateOutputType> | number
          }
        }
      }
      Mark: {
        payload: Prisma.$MarkPayload<ExtArgs>
        fields: Prisma.MarkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MarkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MarkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          findFirst: {
            args: Prisma.MarkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MarkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          findMany: {
            args: Prisma.MarkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>[]
          }
          create: {
            args: Prisma.MarkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          createMany: {
            args: Prisma.MarkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MarkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>[]
          }
          delete: {
            args: Prisma.MarkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          update: {
            args: Prisma.MarkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          deleteMany: {
            args: Prisma.MarkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MarkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MarkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>[]
          }
          upsert: {
            args: Prisma.MarkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarkPayload>
          }
          aggregate: {
            args: Prisma.MarkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMark>
          }
          groupBy: {
            args: Prisma.MarkGroupByArgs<ExtArgs>
            result: $Utils.Optional<MarkGroupByOutputType>[]
          }
          count: {
            args: Prisma.MarkCountArgs<ExtArgs>
            result: $Utils.Optional<MarkCountAggregateOutputType> | number
          }
        }
      }
      Attendance: {
        payload: Prisma.$AttendancePayload<ExtArgs>
        fields: Prisma.AttendanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AttendanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AttendanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          findFirst: {
            args: Prisma.AttendanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AttendanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          findMany: {
            args: Prisma.AttendanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>[]
          }
          create: {
            args: Prisma.AttendanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          createMany: {
            args: Prisma.AttendanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AttendanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>[]
          }
          delete: {
            args: Prisma.AttendanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          update: {
            args: Prisma.AttendanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          deleteMany: {
            args: Prisma.AttendanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AttendanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AttendanceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>[]
          }
          upsert: {
            args: Prisma.AttendanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          aggregate: {
            args: Prisma.AttendanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttendance>
          }
          groupBy: {
            args: Prisma.AttendanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<AttendanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.AttendanceCountArgs<ExtArgs>
            result: $Utils.Optional<AttendanceCountAggregateOutputType> | number
          }
        }
      }
      FeePayment: {
        payload: Prisma.$FeePaymentPayload<ExtArgs>
        fields: Prisma.FeePaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FeePaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FeePaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          findFirst: {
            args: Prisma.FeePaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FeePaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          findMany: {
            args: Prisma.FeePaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>[]
          }
          create: {
            args: Prisma.FeePaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          createMany: {
            args: Prisma.FeePaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FeePaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>[]
          }
          delete: {
            args: Prisma.FeePaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          update: {
            args: Prisma.FeePaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          deleteMany: {
            args: Prisma.FeePaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FeePaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FeePaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>[]
          }
          upsert: {
            args: Prisma.FeePaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeePaymentPayload>
          }
          aggregate: {
            args: Prisma.FeePaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFeePayment>
          }
          groupBy: {
            args: Prisma.FeePaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<FeePaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.FeePaymentCountArgs<ExtArgs>
            result: $Utils.Optional<FeePaymentCountAggregateOutputType> | number
          }
        }
      }
      FeeAssessment: {
        payload: Prisma.$FeeAssessmentPayload<ExtArgs>
        fields: Prisma.FeeAssessmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FeeAssessmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FeeAssessmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          findFirst: {
            args: Prisma.FeeAssessmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FeeAssessmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          findMany: {
            args: Prisma.FeeAssessmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>[]
          }
          create: {
            args: Prisma.FeeAssessmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          createMany: {
            args: Prisma.FeeAssessmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FeeAssessmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>[]
          }
          delete: {
            args: Prisma.FeeAssessmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          update: {
            args: Prisma.FeeAssessmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          deleteMany: {
            args: Prisma.FeeAssessmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FeeAssessmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FeeAssessmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>[]
          }
          upsert: {
            args: Prisma.FeeAssessmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FeeAssessmentPayload>
          }
          aggregate: {
            args: Prisma.FeeAssessmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFeeAssessment>
          }
          groupBy: {
            args: Prisma.FeeAssessmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<FeeAssessmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.FeeAssessmentCountArgs<ExtArgs>
            result: $Utils.Optional<FeeAssessmentCountAggregateOutputType> | number
          }
        }
      }
      AcademicYear: {
        payload: Prisma.$AcademicYearPayload<ExtArgs>
        fields: Prisma.AcademicYearFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AcademicYearFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AcademicYearFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          findFirst: {
            args: Prisma.AcademicYearFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AcademicYearFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          findMany: {
            args: Prisma.AcademicYearFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>[]
          }
          create: {
            args: Prisma.AcademicYearCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          createMany: {
            args: Prisma.AcademicYearCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AcademicYearCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>[]
          }
          delete: {
            args: Prisma.AcademicYearDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          update: {
            args: Prisma.AcademicYearUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          deleteMany: {
            args: Prisma.AcademicYearDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AcademicYearUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AcademicYearUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>[]
          }
          upsert: {
            args: Prisma.AcademicYearUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicYearPayload>
          }
          aggregate: {
            args: Prisma.AcademicYearAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAcademicYear>
          }
          groupBy: {
            args: Prisma.AcademicYearGroupByArgs<ExtArgs>
            result: $Utils.Optional<AcademicYearGroupByOutputType>[]
          }
          count: {
            args: Prisma.AcademicYearCountArgs<ExtArgs>
            result: $Utils.Optional<AcademicYearCountAggregateOutputType> | number
          }
        }
      }
      AcademicTerm: {
        payload: Prisma.$AcademicTermPayload<ExtArgs>
        fields: Prisma.AcademicTermFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AcademicTermFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AcademicTermFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          findFirst: {
            args: Prisma.AcademicTermFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AcademicTermFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          findMany: {
            args: Prisma.AcademicTermFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>[]
          }
          create: {
            args: Prisma.AcademicTermCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          createMany: {
            args: Prisma.AcademicTermCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AcademicTermCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>[]
          }
          delete: {
            args: Prisma.AcademicTermDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          update: {
            args: Prisma.AcademicTermUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          deleteMany: {
            args: Prisma.AcademicTermDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AcademicTermUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AcademicTermUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>[]
          }
          upsert: {
            args: Prisma.AcademicTermUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicTermPayload>
          }
          aggregate: {
            args: Prisma.AcademicTermAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAcademicTerm>
          }
          groupBy: {
            args: Prisma.AcademicTermGroupByArgs<ExtArgs>
            result: $Utils.Optional<AcademicTermGroupByOutputType>[]
          }
          count: {
            args: Prisma.AcademicTermCountArgs<ExtArgs>
            result: $Utils.Optional<AcademicTermCountAggregateOutputType> | number
          }
        }
      }
      AcademicCalendarAudit: {
        payload: Prisma.$AcademicCalendarAuditPayload<ExtArgs>
        fields: Prisma.AcademicCalendarAuditFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AcademicCalendarAuditFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AcademicCalendarAuditFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          findFirst: {
            args: Prisma.AcademicCalendarAuditFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AcademicCalendarAuditFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          findMany: {
            args: Prisma.AcademicCalendarAuditFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>[]
          }
          create: {
            args: Prisma.AcademicCalendarAuditCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          createMany: {
            args: Prisma.AcademicCalendarAuditCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AcademicCalendarAuditCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>[]
          }
          delete: {
            args: Prisma.AcademicCalendarAuditDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          update: {
            args: Prisma.AcademicCalendarAuditUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          deleteMany: {
            args: Prisma.AcademicCalendarAuditDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AcademicCalendarAuditUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AcademicCalendarAuditUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>[]
          }
          upsert: {
            args: Prisma.AcademicCalendarAuditUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicCalendarAuditPayload>
          }
          aggregate: {
            args: Prisma.AcademicCalendarAuditAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAcademicCalendarAudit>
          }
          groupBy: {
            args: Prisma.AcademicCalendarAuditGroupByArgs<ExtArgs>
            result: $Utils.Optional<AcademicCalendarAuditGroupByOutputType>[]
          }
          count: {
            args: Prisma.AcademicCalendarAuditCountArgs<ExtArgs>
            result: $Utils.Optional<AcademicCalendarAuditCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    student?: StudentOmit
    teacherAssignment?: TeacherAssignmentOmit
    assessment?: AssessmentOmit
    gradingScale?: GradingScaleOmit
    gradeBand?: GradeBandOmit
    mark?: MarkOmit
    attendance?: AttendanceOmit
    feePayment?: FeePaymentOmit
    feeAssessment?: FeeAssessmentOmit
    academicYear?: AcademicYearOmit
    academicTerm?: AcademicTermOmit
    academicCalendarAudit?: AcademicCalendarAuditOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    students: number
    teacherAssignments: number
    attendanceRecords: number
    academicCalendarAudits: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    students?: boolean | UserCountOutputTypeCountStudentsArgs
    teacherAssignments?: boolean | UserCountOutputTypeCountTeacherAssignmentsArgs
    attendanceRecords?: boolean | UserCountOutputTypeCountAttendanceRecordsArgs
    academicCalendarAudits?: boolean | UserCountOutputTypeCountAcademicCalendarAuditsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountStudentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTeacherAssignmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeacherAssignmentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAttendanceRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAcademicCalendarAuditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicCalendarAuditWhereInput
  }


  /**
   * Count Type StudentCountOutputType
   */

  export type StudentCountOutputType = {
    marks: number
    attendance: number
    fees: number
  }

  export type StudentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    marks?: boolean | StudentCountOutputTypeCountMarksArgs
    attendance?: boolean | StudentCountOutputTypeCountAttendanceArgs
    fees?: boolean | StudentCountOutputTypeCountFeesArgs
  }

  // Custom InputTypes
  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentCountOutputType
     */
    select?: StudentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountMarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarkWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountAttendanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountFeesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FeePaymentWhereInput
  }


  /**
   * Count Type TeacherAssignmentCountOutputType
   */

  export type TeacherAssignmentCountOutputType = {
    assessments: number
  }

  export type TeacherAssignmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessments?: boolean | TeacherAssignmentCountOutputTypeCountAssessmentsArgs
  }

  // Custom InputTypes
  /**
   * TeacherAssignmentCountOutputType without action
   */
  export type TeacherAssignmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignmentCountOutputType
     */
    select?: TeacherAssignmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeacherAssignmentCountOutputType without action
   */
  export type TeacherAssignmentCountOutputTypeCountAssessmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentWhereInput
  }


  /**
   * Count Type AssessmentCountOutputType
   */

  export type AssessmentCountOutputType = {
    marks: number
  }

  export type AssessmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    marks?: boolean | AssessmentCountOutputTypeCountMarksArgs
  }

  // Custom InputTypes
  /**
   * AssessmentCountOutputType without action
   */
  export type AssessmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentCountOutputType
     */
    select?: AssessmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AssessmentCountOutputType without action
   */
  export type AssessmentCountOutputTypeCountMarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarkWhereInput
  }


  /**
   * Count Type GradingScaleCountOutputType
   */

  export type GradingScaleCountOutputType = {
    gradeBands: number
    assessments: number
  }

  export type GradingScaleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gradeBands?: boolean | GradingScaleCountOutputTypeCountGradeBandsArgs
    assessments?: boolean | GradingScaleCountOutputTypeCountAssessmentsArgs
  }

  // Custom InputTypes
  /**
   * GradingScaleCountOutputType without action
   */
  export type GradingScaleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScaleCountOutputType
     */
    select?: GradingScaleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GradingScaleCountOutputType without action
   */
  export type GradingScaleCountOutputTypeCountGradeBandsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradeBandWhereInput
  }

  /**
   * GradingScaleCountOutputType without action
   */
  export type GradingScaleCountOutputTypeCountAssessmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentWhereInput
  }


  /**
   * Count Type FeeAssessmentCountOutputType
   */

  export type FeeAssessmentCountOutputType = {
    payments: number
  }

  export type FeeAssessmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | FeeAssessmentCountOutputTypeCountPaymentsArgs
  }

  // Custom InputTypes
  /**
   * FeeAssessmentCountOutputType without action
   */
  export type FeeAssessmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessmentCountOutputType
     */
    select?: FeeAssessmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FeeAssessmentCountOutputType without action
   */
  export type FeeAssessmentCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FeePaymentWhereInput
  }


  /**
   * Count Type AcademicYearCountOutputType
   */

  export type AcademicYearCountOutputType = {
    terms: number
  }

  export type AcademicYearCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    terms?: boolean | AcademicYearCountOutputTypeCountTermsArgs
  }

  // Custom InputTypes
  /**
   * AcademicYearCountOutputType without action
   */
  export type AcademicYearCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYearCountOutputType
     */
    select?: AcademicYearCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AcademicYearCountOutputType without action
   */
  export type AcademicYearCountOutputTypeCountTermsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicTermWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    role: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    role: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    role: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    password: string
    role: string
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    students?: boolean | User$studentsArgs<ExtArgs>
    teacherAssignments?: boolean | User$teacherAssignmentsArgs<ExtArgs>
    attendanceRecords?: boolean | User$attendanceRecordsArgs<ExtArgs>
    academicCalendarAudits?: boolean | User$academicCalendarAuditsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "role", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    students?: boolean | User$studentsArgs<ExtArgs>
    teacherAssignments?: boolean | User$teacherAssignmentsArgs<ExtArgs>
    attendanceRecords?: boolean | User$attendanceRecordsArgs<ExtArgs>
    academicCalendarAudits?: boolean | User$academicCalendarAuditsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      students: Prisma.$StudentPayload<ExtArgs>[]
      teacherAssignments: Prisma.$TeacherAssignmentPayload<ExtArgs>[]
      attendanceRecords: Prisma.$AttendancePayload<ExtArgs>[]
      academicCalendarAudits: Prisma.$AcademicCalendarAuditPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      password: string
      role: string
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    students<T extends User$studentsArgs<ExtArgs> = {}>(args?: Subset<T, User$studentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    teacherAssignments<T extends User$teacherAssignmentsArgs<ExtArgs> = {}>(args?: Subset<T, User$teacherAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attendanceRecords<T extends User$attendanceRecordsArgs<ExtArgs> = {}>(args?: Subset<T, User$attendanceRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    academicCalendarAudits<T extends User$academicCalendarAuditsArgs<ExtArgs> = {}>(args?: Subset<T, User$academicCalendarAuditsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.students
   */
  export type User$studentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    cursor?: StudentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * User.teacherAssignments
   */
  export type User$teacherAssignmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    where?: TeacherAssignmentWhereInput
    orderBy?: TeacherAssignmentOrderByWithRelationInput | TeacherAssignmentOrderByWithRelationInput[]
    cursor?: TeacherAssignmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeacherAssignmentScalarFieldEnum | TeacherAssignmentScalarFieldEnum[]
  }

  /**
   * User.attendanceRecords
   */
  export type User$attendanceRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    where?: AttendanceWhereInput
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    cursor?: AttendanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * User.academicCalendarAudits
   */
  export type User$academicCalendarAuditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    where?: AcademicCalendarAuditWhereInput
    orderBy?: AcademicCalendarAuditOrderByWithRelationInput | AcademicCalendarAuditOrderByWithRelationInput[]
    cursor?: AcademicCalendarAuditWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AcademicCalendarAuditScalarFieldEnum | AcademicCalendarAuditScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Student
   */

  export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  export type StudentAvgAggregateOutputType = {
    id: number | null
    guardianId: number | null
  }

  export type StudentSumAggregateOutputType = {
    id: number | null
    guardianId: number | null
  }

  export type StudentMinAggregateOutputType = {
    id: number | null
    firstName: string | null
    lastName: string | null
    class: string | null
    stream: string | null
    guardianId: number | null
    isArchived: boolean | null
  }

  export type StudentMaxAggregateOutputType = {
    id: number | null
    firstName: string | null
    lastName: string | null
    class: string | null
    stream: string | null
    guardianId: number | null
    isArchived: boolean | null
  }

  export type StudentCountAggregateOutputType = {
    id: number
    firstName: number
    lastName: number
    class: number
    stream: number
    guardianId: number
    isArchived: number
    _all: number
  }


  export type StudentAvgAggregateInputType = {
    id?: true
    guardianId?: true
  }

  export type StudentSumAggregateInputType = {
    id?: true
    guardianId?: true
  }

  export type StudentMinAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    class?: true
    stream?: true
    guardianId?: true
    isArchived?: true
  }

  export type StudentMaxAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    class?: true
    stream?: true
    guardianId?: true
    isArchived?: true
  }

  export type StudentCountAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    class?: true
    stream?: true
    guardianId?: true
    isArchived?: true
    _all?: true
  }

  export type StudentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Student to aggregate.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Students
    **/
    _count?: true | StudentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentMaxAggregateInputType
  }

  export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudent[P]>
      : GetScalarType<T[P], AggregateStudent[P]>
  }




  export type StudentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithAggregationInput | StudentOrderByWithAggregationInput[]
    by: StudentScalarFieldEnum[] | StudentScalarFieldEnum
    having?: StudentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentCountAggregateInputType | true
    _avg?: StudentAvgAggregateInputType
    _sum?: StudentSumAggregateInputType
    _min?: StudentMinAggregateInputType
    _max?: StudentMaxAggregateInputType
  }

  export type StudentGroupByOutputType = {
    id: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived: boolean
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupByOutputType[P]>
        }
      >
    >


  export type StudentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    class?: boolean
    stream?: boolean
    guardianId?: boolean
    isArchived?: boolean
    guardian?: boolean | UserDefaultArgs<ExtArgs>
    marks?: boolean | Student$marksArgs<ExtArgs>
    attendance?: boolean | Student$attendanceArgs<ExtArgs>
    fees?: boolean | Student$feesArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    class?: boolean
    stream?: boolean
    guardianId?: boolean
    isArchived?: boolean
    guardian?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    class?: boolean
    stream?: boolean
    guardianId?: boolean
    isArchived?: boolean
    guardian?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectScalar = {
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    class?: boolean
    stream?: boolean
    guardianId?: boolean
    isArchived?: boolean
  }

  export type StudentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "firstName" | "lastName" | "class" | "stream" | "guardianId" | "isArchived", ExtArgs["result"]["student"]>
  export type StudentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    guardian?: boolean | UserDefaultArgs<ExtArgs>
    marks?: boolean | Student$marksArgs<ExtArgs>
    attendance?: boolean | Student$attendanceArgs<ExtArgs>
    fees?: boolean | Student$feesArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    guardian?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type StudentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    guardian?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $StudentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Student"
    objects: {
      guardian: Prisma.$UserPayload<ExtArgs>
      marks: Prisma.$MarkPayload<ExtArgs>[]
      attendance: Prisma.$AttendancePayload<ExtArgs>[]
      fees: Prisma.$FeePaymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      firstName: string
      lastName: string
      class: string
      stream: string
      guardianId: number
      isArchived: boolean
    }, ExtArgs["result"]["student"]>
    composites: {}
  }

  type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = $Result.GetResult<Prisma.$StudentPayload, S>

  type StudentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentCountAggregateInputType | true
    }

  export interface StudentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Student'], meta: { name: 'Student' } }
    /**
     * Find zero or one Student that matches the filter.
     * @param {StudentFindUniqueArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentFindUniqueArgs>(args: SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Student that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentFindUniqueOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentFindFirstArgs>(args?: SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Students that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Students
     * const students = await prisma.student.findMany()
     * 
     * // Get first 10 Students
     * const students = await prisma.student.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentWithIdOnly = await prisma.student.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentFindManyArgs>(args?: SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Student.
     * @param {StudentCreateArgs} args - Arguments to create a Student.
     * @example
     * // Create one Student
     * const Student = await prisma.student.create({
     *   data: {
     *     // ... data to create a Student
     *   }
     * })
     * 
     */
    create<T extends StudentCreateArgs>(args: SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Students.
     * @param {StudentCreateManyArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentCreateManyArgs>(args?: SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Students and returns the data saved in the database.
     * @param {StudentCreateManyAndReturnArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Students and only return the `id`
     * const studentWithIdOnly = await prisma.student.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Student.
     * @param {StudentDeleteArgs} args - Arguments to delete one Student.
     * @example
     * // Delete one Student
     * const Student = await prisma.student.delete({
     *   where: {
     *     // ... filter to delete one Student
     *   }
     * })
     * 
     */
    delete<T extends StudentDeleteArgs>(args: SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Student.
     * @param {StudentUpdateArgs} args - Arguments to update one Student.
     * @example
     * // Update one Student
     * const student = await prisma.student.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentUpdateArgs>(args: SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Students.
     * @param {StudentDeleteManyArgs} args - Arguments to filter Students to delete.
     * @example
     * // Delete a few Students
     * const { count } = await prisma.student.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDeleteManyArgs>(args?: SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentUpdateManyArgs>(args: SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students and returns the data updated in the database.
     * @param {StudentUpdateManyAndReturnArgs} args - Arguments to update many Students.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Students and only return the `id`
     * const studentWithIdOnly = await prisma.student.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Student.
     * @param {StudentUpsertArgs} args - Arguments to update or create a Student.
     * @example
     * // Update or create a Student
     * const student = await prisma.student.upsert({
     *   create: {
     *     // ... data to create a Student
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Student we want to update
     *   }
     * })
     */
    upsert<T extends StudentUpsertArgs>(args: SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentCountArgs} args - Arguments to filter Students to count.
     * @example
     * // Count the number of Students
     * const count = await prisma.student.count({
     *   where: {
     *     // ... the filter for the Students we want to count
     *   }
     * })
    **/
    count<T extends StudentCountArgs>(
      args?: Subset<T, StudentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentAggregateArgs>(args: Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>

    /**
     * Group by Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Student model
   */
  readonly fields: StudentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Student.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    guardian<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    marks<T extends Student$marksArgs<ExtArgs> = {}>(args?: Subset<T, Student$marksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attendance<T extends Student$attendanceArgs<ExtArgs> = {}>(args?: Subset<T, Student$attendanceArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fees<T extends Student$feesArgs<ExtArgs> = {}>(args?: Subset<T, Student$feesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Student model
   */
  interface StudentFieldRefs {
    readonly id: FieldRef<"Student", 'Int'>
    readonly firstName: FieldRef<"Student", 'String'>
    readonly lastName: FieldRef<"Student", 'String'>
    readonly class: FieldRef<"Student", 'String'>
    readonly stream: FieldRef<"Student", 'String'>
    readonly guardianId: FieldRef<"Student", 'Int'>
    readonly isArchived: FieldRef<"Student", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Student findUnique
   */
  export type StudentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findUniqueOrThrow
   */
  export type StudentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findFirst
   */
  export type StudentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findFirstOrThrow
   */
  export type StudentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findMany
   */
  export type StudentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Students to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student create
   */
  export type StudentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to create a Student.
     */
    data: XOR<StudentCreateInput, StudentUncheckedCreateInput>
  }

  /**
   * Student createMany
   */
  export type StudentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Student createManyAndReturn
   */
  export type StudentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Student update
   */
  export type StudentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to update a Student.
     */
    data: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
    /**
     * Choose, which Student to update.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student updateMany
   */
  export type StudentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
  }

  /**
   * Student updateManyAndReturn
   */
  export type StudentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Student upsert
   */
  export type StudentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The filter to search for the Student to update in case it exists.
     */
    where: StudentWhereUniqueInput
    /**
     * In case the Student found by the `where` argument doesn't exist, create a new Student with this data.
     */
    create: XOR<StudentCreateInput, StudentUncheckedCreateInput>
    /**
     * In case the Student was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
  }

  /**
   * Student delete
   */
  export type StudentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter which Student to delete.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student deleteMany
   */
  export type StudentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Students to delete
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to delete.
     */
    limit?: number
  }

  /**
   * Student.marks
   */
  export type Student$marksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    where?: MarkWhereInput
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    cursor?: MarkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MarkScalarFieldEnum | MarkScalarFieldEnum[]
  }

  /**
   * Student.attendance
   */
  export type Student$attendanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    where?: AttendanceWhereInput
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    cursor?: AttendanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Student.fees
   */
  export type Student$feesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    where?: FeePaymentWhereInput
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    cursor?: FeePaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FeePaymentScalarFieldEnum | FeePaymentScalarFieldEnum[]
  }

  /**
   * Student without action
   */
  export type StudentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
  }


  /**
   * Model TeacherAssignment
   */

  export type AggregateTeacherAssignment = {
    _count: TeacherAssignmentCountAggregateOutputType | null
    _avg: TeacherAssignmentAvgAggregateOutputType | null
    _sum: TeacherAssignmentSumAggregateOutputType | null
    _min: TeacherAssignmentMinAggregateOutputType | null
    _max: TeacherAssignmentMaxAggregateOutputType | null
  }

  export type TeacherAssignmentAvgAggregateOutputType = {
    id: number | null
    teacherId: number | null
  }

  export type TeacherAssignmentSumAggregateOutputType = {
    id: number | null
    teacherId: number | null
  }

  export type TeacherAssignmentMinAggregateOutputType = {
    id: number | null
    teacherId: number | null
    class: string | null
    stream: string | null
    subject: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeacherAssignmentMaxAggregateOutputType = {
    id: number | null
    teacherId: number | null
    class: string | null
    stream: string | null
    subject: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeacherAssignmentCountAggregateOutputType = {
    id: number
    teacherId: number
    class: number
    stream: number
    subject: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TeacherAssignmentAvgAggregateInputType = {
    id?: true
    teacherId?: true
  }

  export type TeacherAssignmentSumAggregateInputType = {
    id?: true
    teacherId?: true
  }

  export type TeacherAssignmentMinAggregateInputType = {
    id?: true
    teacherId?: true
    class?: true
    stream?: true
    subject?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeacherAssignmentMaxAggregateInputType = {
    id?: true
    teacherId?: true
    class?: true
    stream?: true
    subject?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeacherAssignmentCountAggregateInputType = {
    id?: true
    teacherId?: true
    class?: true
    stream?: true
    subject?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TeacherAssignmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeacherAssignment to aggregate.
     */
    where?: TeacherAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeacherAssignments to fetch.
     */
    orderBy?: TeacherAssignmentOrderByWithRelationInput | TeacherAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeacherAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeacherAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeacherAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TeacherAssignments
    **/
    _count?: true | TeacherAssignmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TeacherAssignmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TeacherAssignmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeacherAssignmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeacherAssignmentMaxAggregateInputType
  }

  export type GetTeacherAssignmentAggregateType<T extends TeacherAssignmentAggregateArgs> = {
        [P in keyof T & keyof AggregateTeacherAssignment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeacherAssignment[P]>
      : GetScalarType<T[P], AggregateTeacherAssignment[P]>
  }




  export type TeacherAssignmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeacherAssignmentWhereInput
    orderBy?: TeacherAssignmentOrderByWithAggregationInput | TeacherAssignmentOrderByWithAggregationInput[]
    by: TeacherAssignmentScalarFieldEnum[] | TeacherAssignmentScalarFieldEnum
    having?: TeacherAssignmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeacherAssignmentCountAggregateInputType | true
    _avg?: TeacherAssignmentAvgAggregateInputType
    _sum?: TeacherAssignmentSumAggregateInputType
    _min?: TeacherAssignmentMinAggregateInputType
    _max?: TeacherAssignmentMaxAggregateInputType
  }

  export type TeacherAssignmentGroupByOutputType = {
    id: number
    teacherId: number
    class: string
    stream: string
    subject: string
    createdAt: Date
    updatedAt: Date
    _count: TeacherAssignmentCountAggregateOutputType | null
    _avg: TeacherAssignmentAvgAggregateOutputType | null
    _sum: TeacherAssignmentSumAggregateOutputType | null
    _min: TeacherAssignmentMinAggregateOutputType | null
    _max: TeacherAssignmentMaxAggregateOutputType | null
  }

  type GetTeacherAssignmentGroupByPayload<T extends TeacherAssignmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeacherAssignmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeacherAssignmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeacherAssignmentGroupByOutputType[P]>
            : GetScalarType<T[P], TeacherAssignmentGroupByOutputType[P]>
        }
      >
    >


  export type TeacherAssignmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teacherId?: boolean
    class?: boolean
    stream?: boolean
    subject?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    teacher?: boolean | UserDefaultArgs<ExtArgs>
    assessments?: boolean | TeacherAssignment$assessmentsArgs<ExtArgs>
    _count?: boolean | TeacherAssignmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teacherAssignment"]>

  export type TeacherAssignmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teacherId?: boolean
    class?: boolean
    stream?: boolean
    subject?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    teacher?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teacherAssignment"]>

  export type TeacherAssignmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teacherId?: boolean
    class?: boolean
    stream?: boolean
    subject?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    teacher?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teacherAssignment"]>

  export type TeacherAssignmentSelectScalar = {
    id?: boolean
    teacherId?: boolean
    class?: boolean
    stream?: boolean
    subject?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TeacherAssignmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "teacherId" | "class" | "stream" | "subject" | "createdAt" | "updatedAt", ExtArgs["result"]["teacherAssignment"]>
  export type TeacherAssignmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | UserDefaultArgs<ExtArgs>
    assessments?: boolean | TeacherAssignment$assessmentsArgs<ExtArgs>
    _count?: boolean | TeacherAssignmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TeacherAssignmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type TeacherAssignmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $TeacherAssignmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TeacherAssignment"
    objects: {
      teacher: Prisma.$UserPayload<ExtArgs>
      assessments: Prisma.$AssessmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      teacherId: number
      class: string
      stream: string
      subject: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["teacherAssignment"]>
    composites: {}
  }

  type TeacherAssignmentGetPayload<S extends boolean | null | undefined | TeacherAssignmentDefaultArgs> = $Result.GetResult<Prisma.$TeacherAssignmentPayload, S>

  type TeacherAssignmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeacherAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeacherAssignmentCountAggregateInputType | true
    }

  export interface TeacherAssignmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TeacherAssignment'], meta: { name: 'TeacherAssignment' } }
    /**
     * Find zero or one TeacherAssignment that matches the filter.
     * @param {TeacherAssignmentFindUniqueArgs} args - Arguments to find a TeacherAssignment
     * @example
     * // Get one TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeacherAssignmentFindUniqueArgs>(args: SelectSubset<T, TeacherAssignmentFindUniqueArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TeacherAssignment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeacherAssignmentFindUniqueOrThrowArgs} args - Arguments to find a TeacherAssignment
     * @example
     * // Get one TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeacherAssignmentFindUniqueOrThrowArgs>(args: SelectSubset<T, TeacherAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeacherAssignment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentFindFirstArgs} args - Arguments to find a TeacherAssignment
     * @example
     * // Get one TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeacherAssignmentFindFirstArgs>(args?: SelectSubset<T, TeacherAssignmentFindFirstArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeacherAssignment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentFindFirstOrThrowArgs} args - Arguments to find a TeacherAssignment
     * @example
     * // Get one TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeacherAssignmentFindFirstOrThrowArgs>(args?: SelectSubset<T, TeacherAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TeacherAssignments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeacherAssignments
     * const teacherAssignments = await prisma.teacherAssignment.findMany()
     * 
     * // Get first 10 TeacherAssignments
     * const teacherAssignments = await prisma.teacherAssignment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teacherAssignmentWithIdOnly = await prisma.teacherAssignment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeacherAssignmentFindManyArgs>(args?: SelectSubset<T, TeacherAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TeacherAssignment.
     * @param {TeacherAssignmentCreateArgs} args - Arguments to create a TeacherAssignment.
     * @example
     * // Create one TeacherAssignment
     * const TeacherAssignment = await prisma.teacherAssignment.create({
     *   data: {
     *     // ... data to create a TeacherAssignment
     *   }
     * })
     * 
     */
    create<T extends TeacherAssignmentCreateArgs>(args: SelectSubset<T, TeacherAssignmentCreateArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TeacherAssignments.
     * @param {TeacherAssignmentCreateManyArgs} args - Arguments to create many TeacherAssignments.
     * @example
     * // Create many TeacherAssignments
     * const teacherAssignment = await prisma.teacherAssignment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeacherAssignmentCreateManyArgs>(args?: SelectSubset<T, TeacherAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TeacherAssignments and returns the data saved in the database.
     * @param {TeacherAssignmentCreateManyAndReturnArgs} args - Arguments to create many TeacherAssignments.
     * @example
     * // Create many TeacherAssignments
     * const teacherAssignment = await prisma.teacherAssignment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TeacherAssignments and only return the `id`
     * const teacherAssignmentWithIdOnly = await prisma.teacherAssignment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeacherAssignmentCreateManyAndReturnArgs>(args?: SelectSubset<T, TeacherAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TeacherAssignment.
     * @param {TeacherAssignmentDeleteArgs} args - Arguments to delete one TeacherAssignment.
     * @example
     * // Delete one TeacherAssignment
     * const TeacherAssignment = await prisma.teacherAssignment.delete({
     *   where: {
     *     // ... filter to delete one TeacherAssignment
     *   }
     * })
     * 
     */
    delete<T extends TeacherAssignmentDeleteArgs>(args: SelectSubset<T, TeacherAssignmentDeleteArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TeacherAssignment.
     * @param {TeacherAssignmentUpdateArgs} args - Arguments to update one TeacherAssignment.
     * @example
     * // Update one TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeacherAssignmentUpdateArgs>(args: SelectSubset<T, TeacherAssignmentUpdateArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TeacherAssignments.
     * @param {TeacherAssignmentDeleteManyArgs} args - Arguments to filter TeacherAssignments to delete.
     * @example
     * // Delete a few TeacherAssignments
     * const { count } = await prisma.teacherAssignment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeacherAssignmentDeleteManyArgs>(args?: SelectSubset<T, TeacherAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeacherAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeacherAssignments
     * const teacherAssignment = await prisma.teacherAssignment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeacherAssignmentUpdateManyArgs>(args: SelectSubset<T, TeacherAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeacherAssignments and returns the data updated in the database.
     * @param {TeacherAssignmentUpdateManyAndReturnArgs} args - Arguments to update many TeacherAssignments.
     * @example
     * // Update many TeacherAssignments
     * const teacherAssignment = await prisma.teacherAssignment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TeacherAssignments and only return the `id`
     * const teacherAssignmentWithIdOnly = await prisma.teacherAssignment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TeacherAssignmentUpdateManyAndReturnArgs>(args: SelectSubset<T, TeacherAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TeacherAssignment.
     * @param {TeacherAssignmentUpsertArgs} args - Arguments to update or create a TeacherAssignment.
     * @example
     * // Update or create a TeacherAssignment
     * const teacherAssignment = await prisma.teacherAssignment.upsert({
     *   create: {
     *     // ... data to create a TeacherAssignment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeacherAssignment we want to update
     *   }
     * })
     */
    upsert<T extends TeacherAssignmentUpsertArgs>(args: SelectSubset<T, TeacherAssignmentUpsertArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TeacherAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentCountArgs} args - Arguments to filter TeacherAssignments to count.
     * @example
     * // Count the number of TeacherAssignments
     * const count = await prisma.teacherAssignment.count({
     *   where: {
     *     // ... the filter for the TeacherAssignments we want to count
     *   }
     * })
    **/
    count<T extends TeacherAssignmentCountArgs>(
      args?: Subset<T, TeacherAssignmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeacherAssignmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TeacherAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeacherAssignmentAggregateArgs>(args: Subset<T, TeacherAssignmentAggregateArgs>): Prisma.PrismaPromise<GetTeacherAssignmentAggregateType<T>>

    /**
     * Group by TeacherAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAssignmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeacherAssignmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeacherAssignmentGroupByArgs['orderBy'] }
        : { orderBy?: TeacherAssignmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeacherAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeacherAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TeacherAssignment model
   */
  readonly fields: TeacherAssignmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TeacherAssignment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeacherAssignmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    teacher<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    assessments<T extends TeacherAssignment$assessmentsArgs<ExtArgs> = {}>(args?: Subset<T, TeacherAssignment$assessmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TeacherAssignment model
   */
  interface TeacherAssignmentFieldRefs {
    readonly id: FieldRef<"TeacherAssignment", 'Int'>
    readonly teacherId: FieldRef<"TeacherAssignment", 'Int'>
    readonly class: FieldRef<"TeacherAssignment", 'String'>
    readonly stream: FieldRef<"TeacherAssignment", 'String'>
    readonly subject: FieldRef<"TeacherAssignment", 'String'>
    readonly createdAt: FieldRef<"TeacherAssignment", 'DateTime'>
    readonly updatedAt: FieldRef<"TeacherAssignment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TeacherAssignment findUnique
   */
  export type TeacherAssignmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which TeacherAssignment to fetch.
     */
    where: TeacherAssignmentWhereUniqueInput
  }

  /**
   * TeacherAssignment findUniqueOrThrow
   */
  export type TeacherAssignmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which TeacherAssignment to fetch.
     */
    where: TeacherAssignmentWhereUniqueInput
  }

  /**
   * TeacherAssignment findFirst
   */
  export type TeacherAssignmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which TeacherAssignment to fetch.
     */
    where?: TeacherAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeacherAssignments to fetch.
     */
    orderBy?: TeacherAssignmentOrderByWithRelationInput | TeacherAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeacherAssignments.
     */
    cursor?: TeacherAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeacherAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeacherAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeacherAssignments.
     */
    distinct?: TeacherAssignmentScalarFieldEnum | TeacherAssignmentScalarFieldEnum[]
  }

  /**
   * TeacherAssignment findFirstOrThrow
   */
  export type TeacherAssignmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which TeacherAssignment to fetch.
     */
    where?: TeacherAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeacherAssignments to fetch.
     */
    orderBy?: TeacherAssignmentOrderByWithRelationInput | TeacherAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeacherAssignments.
     */
    cursor?: TeacherAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeacherAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeacherAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeacherAssignments.
     */
    distinct?: TeacherAssignmentScalarFieldEnum | TeacherAssignmentScalarFieldEnum[]
  }

  /**
   * TeacherAssignment findMany
   */
  export type TeacherAssignmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter, which TeacherAssignments to fetch.
     */
    where?: TeacherAssignmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeacherAssignments to fetch.
     */
    orderBy?: TeacherAssignmentOrderByWithRelationInput | TeacherAssignmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TeacherAssignments.
     */
    cursor?: TeacherAssignmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeacherAssignments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeacherAssignments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeacherAssignments.
     */
    distinct?: TeacherAssignmentScalarFieldEnum | TeacherAssignmentScalarFieldEnum[]
  }

  /**
   * TeacherAssignment create
   */
  export type TeacherAssignmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to create a TeacherAssignment.
     */
    data: XOR<TeacherAssignmentCreateInput, TeacherAssignmentUncheckedCreateInput>
  }

  /**
   * TeacherAssignment createMany
   */
  export type TeacherAssignmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeacherAssignments.
     */
    data: TeacherAssignmentCreateManyInput | TeacherAssignmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TeacherAssignment createManyAndReturn
   */
  export type TeacherAssignmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * The data used to create many TeacherAssignments.
     */
    data: TeacherAssignmentCreateManyInput | TeacherAssignmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeacherAssignment update
   */
  export type TeacherAssignmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * The data needed to update a TeacherAssignment.
     */
    data: XOR<TeacherAssignmentUpdateInput, TeacherAssignmentUncheckedUpdateInput>
    /**
     * Choose, which TeacherAssignment to update.
     */
    where: TeacherAssignmentWhereUniqueInput
  }

  /**
   * TeacherAssignment updateMany
   */
  export type TeacherAssignmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TeacherAssignments.
     */
    data: XOR<TeacherAssignmentUpdateManyMutationInput, TeacherAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which TeacherAssignments to update
     */
    where?: TeacherAssignmentWhereInput
    /**
     * Limit how many TeacherAssignments to update.
     */
    limit?: number
  }

  /**
   * TeacherAssignment updateManyAndReturn
   */
  export type TeacherAssignmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * The data used to update TeacherAssignments.
     */
    data: XOR<TeacherAssignmentUpdateManyMutationInput, TeacherAssignmentUncheckedUpdateManyInput>
    /**
     * Filter which TeacherAssignments to update
     */
    where?: TeacherAssignmentWhereInput
    /**
     * Limit how many TeacherAssignments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeacherAssignment upsert
   */
  export type TeacherAssignmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * The filter to search for the TeacherAssignment to update in case it exists.
     */
    where: TeacherAssignmentWhereUniqueInput
    /**
     * In case the TeacherAssignment found by the `where` argument doesn't exist, create a new TeacherAssignment with this data.
     */
    create: XOR<TeacherAssignmentCreateInput, TeacherAssignmentUncheckedCreateInput>
    /**
     * In case the TeacherAssignment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeacherAssignmentUpdateInput, TeacherAssignmentUncheckedUpdateInput>
  }

  /**
   * TeacherAssignment delete
   */
  export type TeacherAssignmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
    /**
     * Filter which TeacherAssignment to delete.
     */
    where: TeacherAssignmentWhereUniqueInput
  }

  /**
   * TeacherAssignment deleteMany
   */
  export type TeacherAssignmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeacherAssignments to delete
     */
    where?: TeacherAssignmentWhereInput
    /**
     * Limit how many TeacherAssignments to delete.
     */
    limit?: number
  }

  /**
   * TeacherAssignment.assessments
   */
  export type TeacherAssignment$assessmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    where?: AssessmentWhereInput
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    cursor?: AssessmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * TeacherAssignment without action
   */
  export type TeacherAssignmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherAssignment
     */
    select?: TeacherAssignmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeacherAssignment
     */
    omit?: TeacherAssignmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherAssignmentInclude<ExtArgs> | null
  }


  /**
   * Model Assessment
   */

  export type AggregateAssessment = {
    _count: AssessmentCountAggregateOutputType | null
    _avg: AssessmentAvgAggregateOutputType | null
    _sum: AssessmentSumAggregateOutputType | null
    _min: AssessmentMinAggregateOutputType | null
    _max: AssessmentMaxAggregateOutputType | null
  }

  export type AssessmentAvgAggregateOutputType = {
    id: number | null
    assignmentId: number | null
    gradingScaleId: number | null
    academicYear: number | null
    maxScore: number | null
  }

  export type AssessmentSumAggregateOutputType = {
    id: number | null
    assignmentId: number | null
    gradingScaleId: number | null
    academicYear: number | null
    maxScore: number | null
  }

  export type AssessmentMinAggregateOutputType = {
    id: number | null
    assignmentId: number | null
    gradingScaleId: number | null
    name: string | null
    term: string | null
    academicYear: number | null
    maxScore: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentMaxAggregateOutputType = {
    id: number | null
    assignmentId: number | null
    gradingScaleId: number | null
    name: string | null
    term: string | null
    academicYear: number | null
    maxScore: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentCountAggregateOutputType = {
    id: number
    assignmentId: number
    gradingScaleId: number
    name: number
    term: number
    academicYear: number
    maxScore: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AssessmentAvgAggregateInputType = {
    id?: true
    assignmentId?: true
    gradingScaleId?: true
    academicYear?: true
    maxScore?: true
  }

  export type AssessmentSumAggregateInputType = {
    id?: true
    assignmentId?: true
    gradingScaleId?: true
    academicYear?: true
    maxScore?: true
  }

  export type AssessmentMinAggregateInputType = {
    id?: true
    assignmentId?: true
    gradingScaleId?: true
    name?: true
    term?: true
    academicYear?: true
    maxScore?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssessmentMaxAggregateInputType = {
    id?: true
    assignmentId?: true
    gradingScaleId?: true
    name?: true
    term?: true
    academicYear?: true
    maxScore?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssessmentCountAggregateInputType = {
    id?: true
    assignmentId?: true
    gradingScaleId?: true
    name?: true
    term?: true
    academicYear?: true
    maxScore?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AssessmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Assessment to aggregate.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Assessments
    **/
    _count?: true | AssessmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AssessmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AssessmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssessmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssessmentMaxAggregateInputType
  }

  export type GetAssessmentAggregateType<T extends AssessmentAggregateArgs> = {
        [P in keyof T & keyof AggregateAssessment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssessment[P]>
      : GetScalarType<T[P], AggregateAssessment[P]>
  }




  export type AssessmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentWhereInput
    orderBy?: AssessmentOrderByWithAggregationInput | AssessmentOrderByWithAggregationInput[]
    by: AssessmentScalarFieldEnum[] | AssessmentScalarFieldEnum
    having?: AssessmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssessmentCountAggregateInputType | true
    _avg?: AssessmentAvgAggregateInputType
    _sum?: AssessmentSumAggregateInputType
    _min?: AssessmentMinAggregateInputType
    _max?: AssessmentMaxAggregateInputType
  }

  export type AssessmentGroupByOutputType = {
    id: number
    assignmentId: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt: Date
    updatedAt: Date
    _count: AssessmentCountAggregateOutputType | null
    _avg: AssessmentAvgAggregateOutputType | null
    _sum: AssessmentSumAggregateOutputType | null
    _min: AssessmentMinAggregateOutputType | null
    _max: AssessmentMaxAggregateOutputType | null
  }

  type GetAssessmentGroupByPayload<T extends AssessmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssessmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssessmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssessmentGroupByOutputType[P]>
            : GetScalarType<T[P], AssessmentGroupByOutputType[P]>
        }
      >
    >


  export type AssessmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assignmentId?: boolean
    gradingScaleId?: boolean
    name?: boolean
    term?: boolean
    academicYear?: boolean
    maxScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
    marks?: boolean | Assessment$marksArgs<ExtArgs>
    _count?: boolean | AssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assignmentId?: boolean
    gradingScaleId?: boolean
    name?: boolean
    term?: boolean
    academicYear?: boolean
    maxScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assignmentId?: boolean
    gradingScaleId?: boolean
    name?: boolean
    term?: boolean
    academicYear?: boolean
    maxScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectScalar = {
    id?: boolean
    assignmentId?: boolean
    gradingScaleId?: boolean
    name?: boolean
    term?: boolean
    academicYear?: boolean
    maxScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AssessmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "assignmentId" | "gradingScaleId" | "name" | "term" | "academicYear" | "maxScore" | "createdAt" | "updatedAt", ExtArgs["result"]["assessment"]>
  export type AssessmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
    marks?: boolean | Assessment$marksArgs<ExtArgs>
    _count?: boolean | AssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AssessmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }
  export type AssessmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignment?: boolean | TeacherAssignmentDefaultArgs<ExtArgs>
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }

  export type $AssessmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Assessment"
    objects: {
      assignment: Prisma.$TeacherAssignmentPayload<ExtArgs>
      gradingScale: Prisma.$GradingScalePayload<ExtArgs>
      marks: Prisma.$MarkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      assignmentId: number
      gradingScaleId: number
      name: string
      term: string
      academicYear: number
      maxScore: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["assessment"]>
    composites: {}
  }

  type AssessmentGetPayload<S extends boolean | null | undefined | AssessmentDefaultArgs> = $Result.GetResult<Prisma.$AssessmentPayload, S>

  type AssessmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssessmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssessmentCountAggregateInputType | true
    }

  export interface AssessmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Assessment'], meta: { name: 'Assessment' } }
    /**
     * Find zero or one Assessment that matches the filter.
     * @param {AssessmentFindUniqueArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssessmentFindUniqueArgs>(args: SelectSubset<T, AssessmentFindUniqueArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Assessment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssessmentFindUniqueOrThrowArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssessmentFindUniqueOrThrowArgs>(args: SelectSubset<T, AssessmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assessment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindFirstArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssessmentFindFirstArgs>(args?: SelectSubset<T, AssessmentFindFirstArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assessment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindFirstOrThrowArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssessmentFindFirstOrThrowArgs>(args?: SelectSubset<T, AssessmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Assessments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Assessments
     * const assessments = await prisma.assessment.findMany()
     * 
     * // Get first 10 Assessments
     * const assessments = await prisma.assessment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assessmentWithIdOnly = await prisma.assessment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssessmentFindManyArgs>(args?: SelectSubset<T, AssessmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Assessment.
     * @param {AssessmentCreateArgs} args - Arguments to create a Assessment.
     * @example
     * // Create one Assessment
     * const Assessment = await prisma.assessment.create({
     *   data: {
     *     // ... data to create a Assessment
     *   }
     * })
     * 
     */
    create<T extends AssessmentCreateArgs>(args: SelectSubset<T, AssessmentCreateArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Assessments.
     * @param {AssessmentCreateManyArgs} args - Arguments to create many Assessments.
     * @example
     * // Create many Assessments
     * const assessment = await prisma.assessment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssessmentCreateManyArgs>(args?: SelectSubset<T, AssessmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Assessments and returns the data saved in the database.
     * @param {AssessmentCreateManyAndReturnArgs} args - Arguments to create many Assessments.
     * @example
     * // Create many Assessments
     * const assessment = await prisma.assessment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Assessments and only return the `id`
     * const assessmentWithIdOnly = await prisma.assessment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssessmentCreateManyAndReturnArgs>(args?: SelectSubset<T, AssessmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Assessment.
     * @param {AssessmentDeleteArgs} args - Arguments to delete one Assessment.
     * @example
     * // Delete one Assessment
     * const Assessment = await prisma.assessment.delete({
     *   where: {
     *     // ... filter to delete one Assessment
     *   }
     * })
     * 
     */
    delete<T extends AssessmentDeleteArgs>(args: SelectSubset<T, AssessmentDeleteArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Assessment.
     * @param {AssessmentUpdateArgs} args - Arguments to update one Assessment.
     * @example
     * // Update one Assessment
     * const assessment = await prisma.assessment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssessmentUpdateArgs>(args: SelectSubset<T, AssessmentUpdateArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Assessments.
     * @param {AssessmentDeleteManyArgs} args - Arguments to filter Assessments to delete.
     * @example
     * // Delete a few Assessments
     * const { count } = await prisma.assessment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssessmentDeleteManyArgs>(args?: SelectSubset<T, AssessmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Assessments
     * const assessment = await prisma.assessment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssessmentUpdateManyArgs>(args: SelectSubset<T, AssessmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assessments and returns the data updated in the database.
     * @param {AssessmentUpdateManyAndReturnArgs} args - Arguments to update many Assessments.
     * @example
     * // Update many Assessments
     * const assessment = await prisma.assessment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Assessments and only return the `id`
     * const assessmentWithIdOnly = await prisma.assessment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AssessmentUpdateManyAndReturnArgs>(args: SelectSubset<T, AssessmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Assessment.
     * @param {AssessmentUpsertArgs} args - Arguments to update or create a Assessment.
     * @example
     * // Update or create a Assessment
     * const assessment = await prisma.assessment.upsert({
     *   create: {
     *     // ... data to create a Assessment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Assessment we want to update
     *   }
     * })
     */
    upsert<T extends AssessmentUpsertArgs>(args: SelectSubset<T, AssessmentUpsertArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Assessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentCountArgs} args - Arguments to filter Assessments to count.
     * @example
     * // Count the number of Assessments
     * const count = await prisma.assessment.count({
     *   where: {
     *     // ... the filter for the Assessments we want to count
     *   }
     * })
    **/
    count<T extends AssessmentCountArgs>(
      args?: Subset<T, AssessmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssessmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Assessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AssessmentAggregateArgs>(args: Subset<T, AssessmentAggregateArgs>): Prisma.PrismaPromise<GetAssessmentAggregateType<T>>

    /**
     * Group by Assessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AssessmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssessmentGroupByArgs['orderBy'] }
        : { orderBy?: AssessmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AssessmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssessmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Assessment model
   */
  readonly fields: AssessmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Assessment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssessmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assignment<T extends TeacherAssignmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeacherAssignmentDefaultArgs<ExtArgs>>): Prisma__TeacherAssignmentClient<$Result.GetResult<Prisma.$TeacherAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    gradingScale<T extends GradingScaleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GradingScaleDefaultArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    marks<T extends Assessment$marksArgs<ExtArgs> = {}>(args?: Subset<T, Assessment$marksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Assessment model
   */
  interface AssessmentFieldRefs {
    readonly id: FieldRef<"Assessment", 'Int'>
    readonly assignmentId: FieldRef<"Assessment", 'Int'>
    readonly gradingScaleId: FieldRef<"Assessment", 'Int'>
    readonly name: FieldRef<"Assessment", 'String'>
    readonly term: FieldRef<"Assessment", 'String'>
    readonly academicYear: FieldRef<"Assessment", 'Int'>
    readonly maxScore: FieldRef<"Assessment", 'Int'>
    readonly createdAt: FieldRef<"Assessment", 'DateTime'>
    readonly updatedAt: FieldRef<"Assessment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Assessment findUnique
   */
  export type AssessmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment findUniqueOrThrow
   */
  export type AssessmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment findFirst
   */
  export type AssessmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assessments.
     */
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment findFirstOrThrow
   */
  export type AssessmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assessments.
     */
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment findMany
   */
  export type AssessmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessments to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assessments.
     */
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment create
   */
  export type AssessmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Assessment.
     */
    data: XOR<AssessmentCreateInput, AssessmentUncheckedCreateInput>
  }

  /**
   * Assessment createMany
   */
  export type AssessmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Assessments.
     */
    data: AssessmentCreateManyInput | AssessmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Assessment createManyAndReturn
   */
  export type AssessmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * The data used to create many Assessments.
     */
    data: AssessmentCreateManyInput | AssessmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Assessment update
   */
  export type AssessmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Assessment.
     */
    data: XOR<AssessmentUpdateInput, AssessmentUncheckedUpdateInput>
    /**
     * Choose, which Assessment to update.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment updateMany
   */
  export type AssessmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Assessments.
     */
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyInput>
    /**
     * Filter which Assessments to update
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to update.
     */
    limit?: number
  }

  /**
   * Assessment updateManyAndReturn
   */
  export type AssessmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * The data used to update Assessments.
     */
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyInput>
    /**
     * Filter which Assessments to update
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Assessment upsert
   */
  export type AssessmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Assessment to update in case it exists.
     */
    where: AssessmentWhereUniqueInput
    /**
     * In case the Assessment found by the `where` argument doesn't exist, create a new Assessment with this data.
     */
    create: XOR<AssessmentCreateInput, AssessmentUncheckedCreateInput>
    /**
     * In case the Assessment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssessmentUpdateInput, AssessmentUncheckedUpdateInput>
  }

  /**
   * Assessment delete
   */
  export type AssessmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter which Assessment to delete.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment deleteMany
   */
  export type AssessmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Assessments to delete
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to delete.
     */
    limit?: number
  }

  /**
   * Assessment.marks
   */
  export type Assessment$marksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    where?: MarkWhereInput
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    cursor?: MarkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MarkScalarFieldEnum | MarkScalarFieldEnum[]
  }

  /**
   * Assessment without action
   */
  export type AssessmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
  }


  /**
   * Model GradingScale
   */

  export type AggregateGradingScale = {
    _count: GradingScaleCountAggregateOutputType | null
    _avg: GradingScaleAvgAggregateOutputType | null
    _sum: GradingScaleSumAggregateOutputType | null
    _min: GradingScaleMinAggregateOutputType | null
    _max: GradingScaleMaxAggregateOutputType | null
  }

  export type GradingScaleAvgAggregateOutputType = {
    id: number | null
  }

  export type GradingScaleSumAggregateOutputType = {
    id: number | null
  }

  export type GradingScaleMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GradingScaleMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GradingScaleCountAggregateOutputType = {
    id: number
    name: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type GradingScaleAvgAggregateInputType = {
    id?: true
  }

  export type GradingScaleSumAggregateInputType = {
    id?: true
  }

  export type GradingScaleMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GradingScaleMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GradingScaleCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type GradingScaleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingScale to aggregate.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GradingScales
    **/
    _count?: true | GradingScaleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GradingScaleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GradingScaleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GradingScaleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GradingScaleMaxAggregateInputType
  }

  export type GetGradingScaleAggregateType<T extends GradingScaleAggregateArgs> = {
        [P in keyof T & keyof AggregateGradingScale]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGradingScale[P]>
      : GetScalarType<T[P], AggregateGradingScale[P]>
  }




  export type GradingScaleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradingScaleWhereInput
    orderBy?: GradingScaleOrderByWithAggregationInput | GradingScaleOrderByWithAggregationInput[]
    by: GradingScaleScalarFieldEnum[] | GradingScaleScalarFieldEnum
    having?: GradingScaleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GradingScaleCountAggregateInputType | true
    _avg?: GradingScaleAvgAggregateInputType
    _sum?: GradingScaleSumAggregateInputType
    _min?: GradingScaleMinAggregateInputType
    _max?: GradingScaleMaxAggregateInputType
  }

  export type GradingScaleGroupByOutputType = {
    id: number
    name: string
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: GradingScaleCountAggregateOutputType | null
    _avg: GradingScaleAvgAggregateOutputType | null
    _sum: GradingScaleSumAggregateOutputType | null
    _min: GradingScaleMinAggregateOutputType | null
    _max: GradingScaleMaxAggregateOutputType | null
  }

  type GetGradingScaleGroupByPayload<T extends GradingScaleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GradingScaleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GradingScaleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GradingScaleGroupByOutputType[P]>
            : GetScalarType<T[P], GradingScaleGroupByOutputType[P]>
        }
      >
    >


  export type GradingScaleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    gradeBands?: boolean | GradingScale$gradeBandsArgs<ExtArgs>
    assessments?: boolean | GradingScale$assessmentsArgs<ExtArgs>
    _count?: boolean | GradingScaleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gradingScale"]>

  export type GradingScaleSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type GradingScaleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["gradingScale"]>
  export type GradingScaleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gradeBands?: boolean | GradingScale$gradeBandsArgs<ExtArgs>
    assessments?: boolean | GradingScale$assessmentsArgs<ExtArgs>
    _count?: boolean | GradingScaleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GradingScaleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GradingScaleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GradingScalePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GradingScale"
    objects: {
      gradeBands: Prisma.$GradeBandPayload<ExtArgs>[]
      assessments: Prisma.$AssessmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["gradingScale"]>
    composites: {}
  }

  type GradingScaleGetPayload<S extends boolean | null | undefined | GradingScaleDefaultArgs> = $Result.GetResult<Prisma.$GradingScalePayload, S>

  type GradingScaleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GradingScaleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GradingScaleCountAggregateInputType | true
    }

  export interface GradingScaleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GradingScale'], meta: { name: 'GradingScale' } }
    /**
     * Find zero or one GradingScale that matches the filter.
     * @param {GradingScaleFindUniqueArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GradingScaleFindUniqueArgs>(args: SelectSubset<T, GradingScaleFindUniqueArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GradingScale that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GradingScaleFindUniqueOrThrowArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GradingScaleFindUniqueOrThrowArgs>(args: SelectSubset<T, GradingScaleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingScale that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindFirstArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GradingScaleFindFirstArgs>(args?: SelectSubset<T, GradingScaleFindFirstArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradingScale that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindFirstOrThrowArgs} args - Arguments to find a GradingScale
     * @example
     * // Get one GradingScale
     * const gradingScale = await prisma.gradingScale.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GradingScaleFindFirstOrThrowArgs>(args?: SelectSubset<T, GradingScaleFindFirstOrThrowArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GradingScales that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GradingScales
     * const gradingScales = await prisma.gradingScale.findMany()
     * 
     * // Get first 10 GradingScales
     * const gradingScales = await prisma.gradingScale.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GradingScaleFindManyArgs>(args?: SelectSubset<T, GradingScaleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GradingScale.
     * @param {GradingScaleCreateArgs} args - Arguments to create a GradingScale.
     * @example
     * // Create one GradingScale
     * const GradingScale = await prisma.gradingScale.create({
     *   data: {
     *     // ... data to create a GradingScale
     *   }
     * })
     * 
     */
    create<T extends GradingScaleCreateArgs>(args: SelectSubset<T, GradingScaleCreateArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GradingScales.
     * @param {GradingScaleCreateManyArgs} args - Arguments to create many GradingScales.
     * @example
     * // Create many GradingScales
     * const gradingScale = await prisma.gradingScale.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GradingScaleCreateManyArgs>(args?: SelectSubset<T, GradingScaleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GradingScales and returns the data saved in the database.
     * @param {GradingScaleCreateManyAndReturnArgs} args - Arguments to create many GradingScales.
     * @example
     * // Create many GradingScales
     * const gradingScale = await prisma.gradingScale.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GradingScales and only return the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GradingScaleCreateManyAndReturnArgs>(args?: SelectSubset<T, GradingScaleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GradingScale.
     * @param {GradingScaleDeleteArgs} args - Arguments to delete one GradingScale.
     * @example
     * // Delete one GradingScale
     * const GradingScale = await prisma.gradingScale.delete({
     *   where: {
     *     // ... filter to delete one GradingScale
     *   }
     * })
     * 
     */
    delete<T extends GradingScaleDeleteArgs>(args: SelectSubset<T, GradingScaleDeleteArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GradingScale.
     * @param {GradingScaleUpdateArgs} args - Arguments to update one GradingScale.
     * @example
     * // Update one GradingScale
     * const gradingScale = await prisma.gradingScale.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GradingScaleUpdateArgs>(args: SelectSubset<T, GradingScaleUpdateArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GradingScales.
     * @param {GradingScaleDeleteManyArgs} args - Arguments to filter GradingScales to delete.
     * @example
     * // Delete a few GradingScales
     * const { count } = await prisma.gradingScale.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GradingScaleDeleteManyArgs>(args?: SelectSubset<T, GradingScaleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingScales.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GradingScales
     * const gradingScale = await prisma.gradingScale.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GradingScaleUpdateManyArgs>(args: SelectSubset<T, GradingScaleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradingScales and returns the data updated in the database.
     * @param {GradingScaleUpdateManyAndReturnArgs} args - Arguments to update many GradingScales.
     * @example
     * // Update many GradingScales
     * const gradingScale = await prisma.gradingScale.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GradingScales and only return the `id`
     * const gradingScaleWithIdOnly = await prisma.gradingScale.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GradingScaleUpdateManyAndReturnArgs>(args: SelectSubset<T, GradingScaleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GradingScale.
     * @param {GradingScaleUpsertArgs} args - Arguments to update or create a GradingScale.
     * @example
     * // Update or create a GradingScale
     * const gradingScale = await prisma.gradingScale.upsert({
     *   create: {
     *     // ... data to create a GradingScale
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GradingScale we want to update
     *   }
     * })
     */
    upsert<T extends GradingScaleUpsertArgs>(args: SelectSubset<T, GradingScaleUpsertArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GradingScales.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleCountArgs} args - Arguments to filter GradingScales to count.
     * @example
     * // Count the number of GradingScales
     * const count = await prisma.gradingScale.count({
     *   where: {
     *     // ... the filter for the GradingScales we want to count
     *   }
     * })
    **/
    count<T extends GradingScaleCountArgs>(
      args?: Subset<T, GradingScaleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GradingScaleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GradingScale.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GradingScaleAggregateArgs>(args: Subset<T, GradingScaleAggregateArgs>): Prisma.PrismaPromise<GetGradingScaleAggregateType<T>>

    /**
     * Group by GradingScale.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradingScaleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GradingScaleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GradingScaleGroupByArgs['orderBy'] }
        : { orderBy?: GradingScaleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GradingScaleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradingScaleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GradingScale model
   */
  readonly fields: GradingScaleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GradingScale.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GradingScaleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    gradeBands<T extends GradingScale$gradeBandsArgs<ExtArgs> = {}>(args?: Subset<T, GradingScale$gradeBandsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    assessments<T extends GradingScale$assessmentsArgs<ExtArgs> = {}>(args?: Subset<T, GradingScale$assessmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GradingScale model
   */
  interface GradingScaleFieldRefs {
    readonly id: FieldRef<"GradingScale", 'Int'>
    readonly name: FieldRef<"GradingScale", 'String'>
    readonly description: FieldRef<"GradingScale", 'String'>
    readonly createdAt: FieldRef<"GradingScale", 'DateTime'>
    readonly updatedAt: FieldRef<"GradingScale", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GradingScale findUnique
   */
  export type GradingScaleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale findUniqueOrThrow
   */
  export type GradingScaleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale findFirst
   */
  export type GradingScaleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingScales.
     */
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale findFirstOrThrow
   */
  export type GradingScaleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScale to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingScales.
     */
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale findMany
   */
  export type GradingScaleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter, which GradingScales to fetch.
     */
    where?: GradingScaleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradingScales to fetch.
     */
    orderBy?: GradingScaleOrderByWithRelationInput | GradingScaleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GradingScales.
     */
    cursor?: GradingScaleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradingScales from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradingScales.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradingScales.
     */
    distinct?: GradingScaleScalarFieldEnum | GradingScaleScalarFieldEnum[]
  }

  /**
   * GradingScale create
   */
  export type GradingScaleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The data needed to create a GradingScale.
     */
    data: XOR<GradingScaleCreateInput, GradingScaleUncheckedCreateInput>
  }

  /**
   * GradingScale createMany
   */
  export type GradingScaleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GradingScales.
     */
    data: GradingScaleCreateManyInput | GradingScaleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradingScale createManyAndReturn
   */
  export type GradingScaleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * The data used to create many GradingScales.
     */
    data: GradingScaleCreateManyInput | GradingScaleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradingScale update
   */
  export type GradingScaleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The data needed to update a GradingScale.
     */
    data: XOR<GradingScaleUpdateInput, GradingScaleUncheckedUpdateInput>
    /**
     * Choose, which GradingScale to update.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale updateMany
   */
  export type GradingScaleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GradingScales.
     */
    data: XOR<GradingScaleUpdateManyMutationInput, GradingScaleUncheckedUpdateManyInput>
    /**
     * Filter which GradingScales to update
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to update.
     */
    limit?: number
  }

  /**
   * GradingScale updateManyAndReturn
   */
  export type GradingScaleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * The data used to update GradingScales.
     */
    data: XOR<GradingScaleUpdateManyMutationInput, GradingScaleUncheckedUpdateManyInput>
    /**
     * Filter which GradingScales to update
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to update.
     */
    limit?: number
  }

  /**
   * GradingScale upsert
   */
  export type GradingScaleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * The filter to search for the GradingScale to update in case it exists.
     */
    where: GradingScaleWhereUniqueInput
    /**
     * In case the GradingScale found by the `where` argument doesn't exist, create a new GradingScale with this data.
     */
    create: XOR<GradingScaleCreateInput, GradingScaleUncheckedCreateInput>
    /**
     * In case the GradingScale was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GradingScaleUpdateInput, GradingScaleUncheckedUpdateInput>
  }

  /**
   * GradingScale delete
   */
  export type GradingScaleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
    /**
     * Filter which GradingScale to delete.
     */
    where: GradingScaleWhereUniqueInput
  }

  /**
   * GradingScale deleteMany
   */
  export type GradingScaleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradingScales to delete
     */
    where?: GradingScaleWhereInput
    /**
     * Limit how many GradingScales to delete.
     */
    limit?: number
  }

  /**
   * GradingScale.gradeBands
   */
  export type GradingScale$gradeBandsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    where?: GradeBandWhereInput
    orderBy?: GradeBandOrderByWithRelationInput | GradeBandOrderByWithRelationInput[]
    cursor?: GradeBandWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GradeBandScalarFieldEnum | GradeBandScalarFieldEnum[]
  }

  /**
   * GradingScale.assessments
   */
  export type GradingScale$assessmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    where?: AssessmentWhereInput
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    cursor?: AssessmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * GradingScale without action
   */
  export type GradingScaleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradingScale
     */
    select?: GradingScaleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradingScale
     */
    omit?: GradingScaleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradingScaleInclude<ExtArgs> | null
  }


  /**
   * Model GradeBand
   */

  export type AggregateGradeBand = {
    _count: GradeBandCountAggregateOutputType | null
    _avg: GradeBandAvgAggregateOutputType | null
    _sum: GradeBandSumAggregateOutputType | null
    _min: GradeBandMinAggregateOutputType | null
    _max: GradeBandMaxAggregateOutputType | null
  }

  export type GradeBandAvgAggregateOutputType = {
    id: number | null
    gradingScaleId: number | null
    minimumPercent: Decimal | null
    maximumPercent: Decimal | null
  }

  export type GradeBandSumAggregateOutputType = {
    id: number | null
    gradingScaleId: number | null
    minimumPercent: Decimal | null
    maximumPercent: Decimal | null
  }

  export type GradeBandMinAggregateOutputType = {
    id: number | null
    gradingScaleId: number | null
    grade: string | null
    minimumPercent: Decimal | null
    maximumPercent: Decimal | null
    remark: string | null
  }

  export type GradeBandMaxAggregateOutputType = {
    id: number | null
    gradingScaleId: number | null
    grade: string | null
    minimumPercent: Decimal | null
    maximumPercent: Decimal | null
    remark: string | null
  }

  export type GradeBandCountAggregateOutputType = {
    id: number
    gradingScaleId: number
    grade: number
    minimumPercent: number
    maximumPercent: number
    remark: number
    _all: number
  }


  export type GradeBandAvgAggregateInputType = {
    id?: true
    gradingScaleId?: true
    minimumPercent?: true
    maximumPercent?: true
  }

  export type GradeBandSumAggregateInputType = {
    id?: true
    gradingScaleId?: true
    minimumPercent?: true
    maximumPercent?: true
  }

  export type GradeBandMinAggregateInputType = {
    id?: true
    gradingScaleId?: true
    grade?: true
    minimumPercent?: true
    maximumPercent?: true
    remark?: true
  }

  export type GradeBandMaxAggregateInputType = {
    id?: true
    gradingScaleId?: true
    grade?: true
    minimumPercent?: true
    maximumPercent?: true
    remark?: true
  }

  export type GradeBandCountAggregateInputType = {
    id?: true
    gradingScaleId?: true
    grade?: true
    minimumPercent?: true
    maximumPercent?: true
    remark?: true
    _all?: true
  }

  export type GradeBandAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradeBand to aggregate.
     */
    where?: GradeBandWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradeBands to fetch.
     */
    orderBy?: GradeBandOrderByWithRelationInput | GradeBandOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GradeBandWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradeBands from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradeBands.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GradeBands
    **/
    _count?: true | GradeBandCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GradeBandAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GradeBandSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GradeBandMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GradeBandMaxAggregateInputType
  }

  export type GetGradeBandAggregateType<T extends GradeBandAggregateArgs> = {
        [P in keyof T & keyof AggregateGradeBand]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGradeBand[P]>
      : GetScalarType<T[P], AggregateGradeBand[P]>
  }




  export type GradeBandGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GradeBandWhereInput
    orderBy?: GradeBandOrderByWithAggregationInput | GradeBandOrderByWithAggregationInput[]
    by: GradeBandScalarFieldEnum[] | GradeBandScalarFieldEnum
    having?: GradeBandScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GradeBandCountAggregateInputType | true
    _avg?: GradeBandAvgAggregateInputType
    _sum?: GradeBandSumAggregateInputType
    _min?: GradeBandMinAggregateInputType
    _max?: GradeBandMaxAggregateInputType
  }

  export type GradeBandGroupByOutputType = {
    id: number
    gradingScaleId: number
    grade: string
    minimumPercent: Decimal
    maximumPercent: Decimal
    remark: string
    _count: GradeBandCountAggregateOutputType | null
    _avg: GradeBandAvgAggregateOutputType | null
    _sum: GradeBandSumAggregateOutputType | null
    _min: GradeBandMinAggregateOutputType | null
    _max: GradeBandMaxAggregateOutputType | null
  }

  type GetGradeBandGroupByPayload<T extends GradeBandGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GradeBandGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GradeBandGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GradeBandGroupByOutputType[P]>
            : GetScalarType<T[P], GradeBandGroupByOutputType[P]>
        }
      >
    >


  export type GradeBandSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gradingScaleId?: boolean
    grade?: boolean
    minimumPercent?: boolean
    maximumPercent?: boolean
    remark?: boolean
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradeBand"]>

  export type GradeBandSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gradingScaleId?: boolean
    grade?: boolean
    minimumPercent?: boolean
    maximumPercent?: boolean
    remark?: boolean
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradeBand"]>

  export type GradeBandSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gradingScaleId?: boolean
    grade?: boolean
    minimumPercent?: boolean
    maximumPercent?: boolean
    remark?: boolean
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gradeBand"]>

  export type GradeBandSelectScalar = {
    id?: boolean
    gradingScaleId?: boolean
    grade?: boolean
    minimumPercent?: boolean
    maximumPercent?: boolean
    remark?: boolean
  }

  export type GradeBandOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "gradingScaleId" | "grade" | "minimumPercent" | "maximumPercent" | "remark", ExtArgs["result"]["gradeBand"]>
  export type GradeBandInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }
  export type GradeBandIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }
  export type GradeBandIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gradingScale?: boolean | GradingScaleDefaultArgs<ExtArgs>
  }

  export type $GradeBandPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GradeBand"
    objects: {
      gradingScale: Prisma.$GradingScalePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      gradingScaleId: number
      grade: string
      minimumPercent: Prisma.Decimal
      maximumPercent: Prisma.Decimal
      remark: string
    }, ExtArgs["result"]["gradeBand"]>
    composites: {}
  }

  type GradeBandGetPayload<S extends boolean | null | undefined | GradeBandDefaultArgs> = $Result.GetResult<Prisma.$GradeBandPayload, S>

  type GradeBandCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GradeBandFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GradeBandCountAggregateInputType | true
    }

  export interface GradeBandDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GradeBand'], meta: { name: 'GradeBand' } }
    /**
     * Find zero or one GradeBand that matches the filter.
     * @param {GradeBandFindUniqueArgs} args - Arguments to find a GradeBand
     * @example
     * // Get one GradeBand
     * const gradeBand = await prisma.gradeBand.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GradeBandFindUniqueArgs>(args: SelectSubset<T, GradeBandFindUniqueArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GradeBand that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GradeBandFindUniqueOrThrowArgs} args - Arguments to find a GradeBand
     * @example
     * // Get one GradeBand
     * const gradeBand = await prisma.gradeBand.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GradeBandFindUniqueOrThrowArgs>(args: SelectSubset<T, GradeBandFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradeBand that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandFindFirstArgs} args - Arguments to find a GradeBand
     * @example
     * // Get one GradeBand
     * const gradeBand = await prisma.gradeBand.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GradeBandFindFirstArgs>(args?: SelectSubset<T, GradeBandFindFirstArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GradeBand that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandFindFirstOrThrowArgs} args - Arguments to find a GradeBand
     * @example
     * // Get one GradeBand
     * const gradeBand = await prisma.gradeBand.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GradeBandFindFirstOrThrowArgs>(args?: SelectSubset<T, GradeBandFindFirstOrThrowArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GradeBands that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GradeBands
     * const gradeBands = await prisma.gradeBand.findMany()
     * 
     * // Get first 10 GradeBands
     * const gradeBands = await prisma.gradeBand.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gradeBandWithIdOnly = await prisma.gradeBand.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GradeBandFindManyArgs>(args?: SelectSubset<T, GradeBandFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GradeBand.
     * @param {GradeBandCreateArgs} args - Arguments to create a GradeBand.
     * @example
     * // Create one GradeBand
     * const GradeBand = await prisma.gradeBand.create({
     *   data: {
     *     // ... data to create a GradeBand
     *   }
     * })
     * 
     */
    create<T extends GradeBandCreateArgs>(args: SelectSubset<T, GradeBandCreateArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GradeBands.
     * @param {GradeBandCreateManyArgs} args - Arguments to create many GradeBands.
     * @example
     * // Create many GradeBands
     * const gradeBand = await prisma.gradeBand.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GradeBandCreateManyArgs>(args?: SelectSubset<T, GradeBandCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GradeBands and returns the data saved in the database.
     * @param {GradeBandCreateManyAndReturnArgs} args - Arguments to create many GradeBands.
     * @example
     * // Create many GradeBands
     * const gradeBand = await prisma.gradeBand.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GradeBands and only return the `id`
     * const gradeBandWithIdOnly = await prisma.gradeBand.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GradeBandCreateManyAndReturnArgs>(args?: SelectSubset<T, GradeBandCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GradeBand.
     * @param {GradeBandDeleteArgs} args - Arguments to delete one GradeBand.
     * @example
     * // Delete one GradeBand
     * const GradeBand = await prisma.gradeBand.delete({
     *   where: {
     *     // ... filter to delete one GradeBand
     *   }
     * })
     * 
     */
    delete<T extends GradeBandDeleteArgs>(args: SelectSubset<T, GradeBandDeleteArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GradeBand.
     * @param {GradeBandUpdateArgs} args - Arguments to update one GradeBand.
     * @example
     * // Update one GradeBand
     * const gradeBand = await prisma.gradeBand.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GradeBandUpdateArgs>(args: SelectSubset<T, GradeBandUpdateArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GradeBands.
     * @param {GradeBandDeleteManyArgs} args - Arguments to filter GradeBands to delete.
     * @example
     * // Delete a few GradeBands
     * const { count } = await prisma.gradeBand.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GradeBandDeleteManyArgs>(args?: SelectSubset<T, GradeBandDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradeBands.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GradeBands
     * const gradeBand = await prisma.gradeBand.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GradeBandUpdateManyArgs>(args: SelectSubset<T, GradeBandUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GradeBands and returns the data updated in the database.
     * @param {GradeBandUpdateManyAndReturnArgs} args - Arguments to update many GradeBands.
     * @example
     * // Update many GradeBands
     * const gradeBand = await prisma.gradeBand.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GradeBands and only return the `id`
     * const gradeBandWithIdOnly = await prisma.gradeBand.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GradeBandUpdateManyAndReturnArgs>(args: SelectSubset<T, GradeBandUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GradeBand.
     * @param {GradeBandUpsertArgs} args - Arguments to update or create a GradeBand.
     * @example
     * // Update or create a GradeBand
     * const gradeBand = await prisma.gradeBand.upsert({
     *   create: {
     *     // ... data to create a GradeBand
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GradeBand we want to update
     *   }
     * })
     */
    upsert<T extends GradeBandUpsertArgs>(args: SelectSubset<T, GradeBandUpsertArgs<ExtArgs>>): Prisma__GradeBandClient<$Result.GetResult<Prisma.$GradeBandPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GradeBands.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandCountArgs} args - Arguments to filter GradeBands to count.
     * @example
     * // Count the number of GradeBands
     * const count = await prisma.gradeBand.count({
     *   where: {
     *     // ... the filter for the GradeBands we want to count
     *   }
     * })
    **/
    count<T extends GradeBandCountArgs>(
      args?: Subset<T, GradeBandCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GradeBandCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GradeBand.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GradeBandAggregateArgs>(args: Subset<T, GradeBandAggregateArgs>): Prisma.PrismaPromise<GetGradeBandAggregateType<T>>

    /**
     * Group by GradeBand.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GradeBandGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GradeBandGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GradeBandGroupByArgs['orderBy'] }
        : { orderBy?: GradeBandGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GradeBandGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradeBandGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GradeBand model
   */
  readonly fields: GradeBandFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GradeBand.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GradeBandClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    gradingScale<T extends GradingScaleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GradingScaleDefaultArgs<ExtArgs>>): Prisma__GradingScaleClient<$Result.GetResult<Prisma.$GradingScalePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GradeBand model
   */
  interface GradeBandFieldRefs {
    readonly id: FieldRef<"GradeBand", 'Int'>
    readonly gradingScaleId: FieldRef<"GradeBand", 'Int'>
    readonly grade: FieldRef<"GradeBand", 'String'>
    readonly minimumPercent: FieldRef<"GradeBand", 'Decimal'>
    readonly maximumPercent: FieldRef<"GradeBand", 'Decimal'>
    readonly remark: FieldRef<"GradeBand", 'String'>
  }
    

  // Custom InputTypes
  /**
   * GradeBand findUnique
   */
  export type GradeBandFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter, which GradeBand to fetch.
     */
    where: GradeBandWhereUniqueInput
  }

  /**
   * GradeBand findUniqueOrThrow
   */
  export type GradeBandFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter, which GradeBand to fetch.
     */
    where: GradeBandWhereUniqueInput
  }

  /**
   * GradeBand findFirst
   */
  export type GradeBandFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter, which GradeBand to fetch.
     */
    where?: GradeBandWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradeBands to fetch.
     */
    orderBy?: GradeBandOrderByWithRelationInput | GradeBandOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradeBands.
     */
    cursor?: GradeBandWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradeBands from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradeBands.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradeBands.
     */
    distinct?: GradeBandScalarFieldEnum | GradeBandScalarFieldEnum[]
  }

  /**
   * GradeBand findFirstOrThrow
   */
  export type GradeBandFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter, which GradeBand to fetch.
     */
    where?: GradeBandWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradeBands to fetch.
     */
    orderBy?: GradeBandOrderByWithRelationInput | GradeBandOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GradeBands.
     */
    cursor?: GradeBandWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradeBands from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradeBands.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradeBands.
     */
    distinct?: GradeBandScalarFieldEnum | GradeBandScalarFieldEnum[]
  }

  /**
   * GradeBand findMany
   */
  export type GradeBandFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter, which GradeBands to fetch.
     */
    where?: GradeBandWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GradeBands to fetch.
     */
    orderBy?: GradeBandOrderByWithRelationInput | GradeBandOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GradeBands.
     */
    cursor?: GradeBandWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GradeBands from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GradeBands.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GradeBands.
     */
    distinct?: GradeBandScalarFieldEnum | GradeBandScalarFieldEnum[]
  }

  /**
   * GradeBand create
   */
  export type GradeBandCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * The data needed to create a GradeBand.
     */
    data: XOR<GradeBandCreateInput, GradeBandUncheckedCreateInput>
  }

  /**
   * GradeBand createMany
   */
  export type GradeBandCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GradeBands.
     */
    data: GradeBandCreateManyInput | GradeBandCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GradeBand createManyAndReturn
   */
  export type GradeBandCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * The data used to create many GradeBands.
     */
    data: GradeBandCreateManyInput | GradeBandCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GradeBand update
   */
  export type GradeBandUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * The data needed to update a GradeBand.
     */
    data: XOR<GradeBandUpdateInput, GradeBandUncheckedUpdateInput>
    /**
     * Choose, which GradeBand to update.
     */
    where: GradeBandWhereUniqueInput
  }

  /**
   * GradeBand updateMany
   */
  export type GradeBandUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GradeBands.
     */
    data: XOR<GradeBandUpdateManyMutationInput, GradeBandUncheckedUpdateManyInput>
    /**
     * Filter which GradeBands to update
     */
    where?: GradeBandWhereInput
    /**
     * Limit how many GradeBands to update.
     */
    limit?: number
  }

  /**
   * GradeBand updateManyAndReturn
   */
  export type GradeBandUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * The data used to update GradeBands.
     */
    data: XOR<GradeBandUpdateManyMutationInput, GradeBandUncheckedUpdateManyInput>
    /**
     * Filter which GradeBands to update
     */
    where?: GradeBandWhereInput
    /**
     * Limit how many GradeBands to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GradeBand upsert
   */
  export type GradeBandUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * The filter to search for the GradeBand to update in case it exists.
     */
    where: GradeBandWhereUniqueInput
    /**
     * In case the GradeBand found by the `where` argument doesn't exist, create a new GradeBand with this data.
     */
    create: XOR<GradeBandCreateInput, GradeBandUncheckedCreateInput>
    /**
     * In case the GradeBand was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GradeBandUpdateInput, GradeBandUncheckedUpdateInput>
  }

  /**
   * GradeBand delete
   */
  export type GradeBandDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
    /**
     * Filter which GradeBand to delete.
     */
    where: GradeBandWhereUniqueInput
  }

  /**
   * GradeBand deleteMany
   */
  export type GradeBandDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GradeBands to delete
     */
    where?: GradeBandWhereInput
    /**
     * Limit how many GradeBands to delete.
     */
    limit?: number
  }

  /**
   * GradeBand without action
   */
  export type GradeBandDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GradeBand
     */
    select?: GradeBandSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GradeBand
     */
    omit?: GradeBandOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GradeBandInclude<ExtArgs> | null
  }


  /**
   * Model Mark
   */

  export type AggregateMark = {
    _count: MarkCountAggregateOutputType | null
    _avg: MarkAvgAggregateOutputType | null
    _sum: MarkSumAggregateOutputType | null
    _min: MarkMinAggregateOutputType | null
    _max: MarkMaxAggregateOutputType | null
  }

  export type MarkAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    academicYear: number | null
    score: number | null
  }

  export type MarkSumAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    academicYear: number | null
    score: number | null
  }

  export type MarkMinAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    subject: string | null
    term: string | null
    academicYear: number | null
    score: number | null
    grade: string | null
  }

  export type MarkMaxAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    subject: string | null
    term: string | null
    academicYear: number | null
    score: number | null
    grade: string | null
  }

  export type MarkCountAggregateOutputType = {
    id: number
    studentId: number
    assessmentId: number
    subject: number
    term: number
    academicYear: number
    score: number
    grade: number
    _all: number
  }


  export type MarkAvgAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    academicYear?: true
    score?: true
  }

  export type MarkSumAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    academicYear?: true
    score?: true
  }

  export type MarkMinAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    subject?: true
    term?: true
    academicYear?: true
    score?: true
    grade?: true
  }

  export type MarkMaxAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    subject?: true
    term?: true
    academicYear?: true
    score?: true
    grade?: true
  }

  export type MarkCountAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    subject?: true
    term?: true
    academicYear?: true
    score?: true
    grade?: true
    _all?: true
  }

  export type MarkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mark to aggregate.
     */
    where?: MarkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Marks to fetch.
     */
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MarkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Marks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Marks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Marks
    **/
    _count?: true | MarkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MarkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MarkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MarkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MarkMaxAggregateInputType
  }

  export type GetMarkAggregateType<T extends MarkAggregateArgs> = {
        [P in keyof T & keyof AggregateMark]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMark[P]>
      : GetScalarType<T[P], AggregateMark[P]>
  }




  export type MarkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarkWhereInput
    orderBy?: MarkOrderByWithAggregationInput | MarkOrderByWithAggregationInput[]
    by: MarkScalarFieldEnum[] | MarkScalarFieldEnum
    having?: MarkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MarkCountAggregateInputType | true
    _avg?: MarkAvgAggregateInputType
    _sum?: MarkSumAggregateInputType
    _min?: MarkMinAggregateInputType
    _max?: MarkMaxAggregateInputType
  }

  export type MarkGroupByOutputType = {
    id: number
    studentId: number
    assessmentId: number | null
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
    _count: MarkCountAggregateOutputType | null
    _avg: MarkAvgAggregateOutputType | null
    _sum: MarkSumAggregateOutputType | null
    _min: MarkMinAggregateOutputType | null
    _max: MarkMaxAggregateOutputType | null
  }

  type GetMarkGroupByPayload<T extends MarkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MarkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MarkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MarkGroupByOutputType[P]>
            : GetScalarType<T[P], MarkGroupByOutputType[P]>
        }
      >
    >


  export type MarkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    subject?: boolean
    term?: boolean
    academicYear?: boolean
    score?: boolean
    grade?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }, ExtArgs["result"]["mark"]>

  export type MarkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    subject?: boolean
    term?: boolean
    academicYear?: boolean
    score?: boolean
    grade?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }, ExtArgs["result"]["mark"]>

  export type MarkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    subject?: boolean
    term?: boolean
    academicYear?: boolean
    score?: boolean
    grade?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }, ExtArgs["result"]["mark"]>

  export type MarkSelectScalar = {
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    subject?: boolean
    term?: boolean
    academicYear?: boolean
    score?: boolean
    grade?: boolean
  }

  export type MarkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "studentId" | "assessmentId" | "subject" | "term" | "academicYear" | "score" | "grade", ExtArgs["result"]["mark"]>
  export type MarkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }
  export type MarkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }
  export type MarkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | Mark$assessmentArgs<ExtArgs>
  }

  export type $MarkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Mark"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
      assessment: Prisma.$AssessmentPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      studentId: number
      assessmentId: number | null
      subject: string
      term: string
      academicYear: number
      score: number
      grade: string
    }, ExtArgs["result"]["mark"]>
    composites: {}
  }

  type MarkGetPayload<S extends boolean | null | undefined | MarkDefaultArgs> = $Result.GetResult<Prisma.$MarkPayload, S>

  type MarkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MarkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MarkCountAggregateInputType | true
    }

  export interface MarkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Mark'], meta: { name: 'Mark' } }
    /**
     * Find zero or one Mark that matches the filter.
     * @param {MarkFindUniqueArgs} args - Arguments to find a Mark
     * @example
     * // Get one Mark
     * const mark = await prisma.mark.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MarkFindUniqueArgs>(args: SelectSubset<T, MarkFindUniqueArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Mark that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MarkFindUniqueOrThrowArgs} args - Arguments to find a Mark
     * @example
     * // Get one Mark
     * const mark = await prisma.mark.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MarkFindUniqueOrThrowArgs>(args: SelectSubset<T, MarkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mark that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkFindFirstArgs} args - Arguments to find a Mark
     * @example
     * // Get one Mark
     * const mark = await prisma.mark.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MarkFindFirstArgs>(args?: SelectSubset<T, MarkFindFirstArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mark that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkFindFirstOrThrowArgs} args - Arguments to find a Mark
     * @example
     * // Get one Mark
     * const mark = await prisma.mark.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MarkFindFirstOrThrowArgs>(args?: SelectSubset<T, MarkFindFirstOrThrowArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Marks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Marks
     * const marks = await prisma.mark.findMany()
     * 
     * // Get first 10 Marks
     * const marks = await prisma.mark.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const markWithIdOnly = await prisma.mark.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MarkFindManyArgs>(args?: SelectSubset<T, MarkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Mark.
     * @param {MarkCreateArgs} args - Arguments to create a Mark.
     * @example
     * // Create one Mark
     * const Mark = await prisma.mark.create({
     *   data: {
     *     // ... data to create a Mark
     *   }
     * })
     * 
     */
    create<T extends MarkCreateArgs>(args: SelectSubset<T, MarkCreateArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Marks.
     * @param {MarkCreateManyArgs} args - Arguments to create many Marks.
     * @example
     * // Create many Marks
     * const mark = await prisma.mark.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MarkCreateManyArgs>(args?: SelectSubset<T, MarkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Marks and returns the data saved in the database.
     * @param {MarkCreateManyAndReturnArgs} args - Arguments to create many Marks.
     * @example
     * // Create many Marks
     * const mark = await prisma.mark.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Marks and only return the `id`
     * const markWithIdOnly = await prisma.mark.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MarkCreateManyAndReturnArgs>(args?: SelectSubset<T, MarkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Mark.
     * @param {MarkDeleteArgs} args - Arguments to delete one Mark.
     * @example
     * // Delete one Mark
     * const Mark = await prisma.mark.delete({
     *   where: {
     *     // ... filter to delete one Mark
     *   }
     * })
     * 
     */
    delete<T extends MarkDeleteArgs>(args: SelectSubset<T, MarkDeleteArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Mark.
     * @param {MarkUpdateArgs} args - Arguments to update one Mark.
     * @example
     * // Update one Mark
     * const mark = await prisma.mark.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MarkUpdateArgs>(args: SelectSubset<T, MarkUpdateArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Marks.
     * @param {MarkDeleteManyArgs} args - Arguments to filter Marks to delete.
     * @example
     * // Delete a few Marks
     * const { count } = await prisma.mark.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MarkDeleteManyArgs>(args?: SelectSubset<T, MarkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Marks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Marks
     * const mark = await prisma.mark.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MarkUpdateManyArgs>(args: SelectSubset<T, MarkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Marks and returns the data updated in the database.
     * @param {MarkUpdateManyAndReturnArgs} args - Arguments to update many Marks.
     * @example
     * // Update many Marks
     * const mark = await prisma.mark.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Marks and only return the `id`
     * const markWithIdOnly = await prisma.mark.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MarkUpdateManyAndReturnArgs>(args: SelectSubset<T, MarkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Mark.
     * @param {MarkUpsertArgs} args - Arguments to update or create a Mark.
     * @example
     * // Update or create a Mark
     * const mark = await prisma.mark.upsert({
     *   create: {
     *     // ... data to create a Mark
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Mark we want to update
     *   }
     * })
     */
    upsert<T extends MarkUpsertArgs>(args: SelectSubset<T, MarkUpsertArgs<ExtArgs>>): Prisma__MarkClient<$Result.GetResult<Prisma.$MarkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Marks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkCountArgs} args - Arguments to filter Marks to count.
     * @example
     * // Count the number of Marks
     * const count = await prisma.mark.count({
     *   where: {
     *     // ... the filter for the Marks we want to count
     *   }
     * })
    **/
    count<T extends MarkCountArgs>(
      args?: Subset<T, MarkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MarkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Mark.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MarkAggregateArgs>(args: Subset<T, MarkAggregateArgs>): Prisma.PrismaPromise<GetMarkAggregateType<T>>

    /**
     * Group by Mark.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MarkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MarkGroupByArgs['orderBy'] }
        : { orderBy?: MarkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MarkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Mark model
   */
  readonly fields: MarkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Mark.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MarkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    assessment<T extends Mark$assessmentArgs<ExtArgs> = {}>(args?: Subset<T, Mark$assessmentArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Mark model
   */
  interface MarkFieldRefs {
    readonly id: FieldRef<"Mark", 'Int'>
    readonly studentId: FieldRef<"Mark", 'Int'>
    readonly assessmentId: FieldRef<"Mark", 'Int'>
    readonly subject: FieldRef<"Mark", 'String'>
    readonly term: FieldRef<"Mark", 'String'>
    readonly academicYear: FieldRef<"Mark", 'Int'>
    readonly score: FieldRef<"Mark", 'Int'>
    readonly grade: FieldRef<"Mark", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Mark findUnique
   */
  export type MarkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter, which Mark to fetch.
     */
    where: MarkWhereUniqueInput
  }

  /**
   * Mark findUniqueOrThrow
   */
  export type MarkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter, which Mark to fetch.
     */
    where: MarkWhereUniqueInput
  }

  /**
   * Mark findFirst
   */
  export type MarkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter, which Mark to fetch.
     */
    where?: MarkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Marks to fetch.
     */
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Marks.
     */
    cursor?: MarkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Marks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Marks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Marks.
     */
    distinct?: MarkScalarFieldEnum | MarkScalarFieldEnum[]
  }

  /**
   * Mark findFirstOrThrow
   */
  export type MarkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter, which Mark to fetch.
     */
    where?: MarkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Marks to fetch.
     */
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Marks.
     */
    cursor?: MarkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Marks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Marks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Marks.
     */
    distinct?: MarkScalarFieldEnum | MarkScalarFieldEnum[]
  }

  /**
   * Mark findMany
   */
  export type MarkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter, which Marks to fetch.
     */
    where?: MarkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Marks to fetch.
     */
    orderBy?: MarkOrderByWithRelationInput | MarkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Marks.
     */
    cursor?: MarkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Marks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Marks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Marks.
     */
    distinct?: MarkScalarFieldEnum | MarkScalarFieldEnum[]
  }

  /**
   * Mark create
   */
  export type MarkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * The data needed to create a Mark.
     */
    data: XOR<MarkCreateInput, MarkUncheckedCreateInput>
  }

  /**
   * Mark createMany
   */
  export type MarkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Marks.
     */
    data: MarkCreateManyInput | MarkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mark createManyAndReturn
   */
  export type MarkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * The data used to create many Marks.
     */
    data: MarkCreateManyInput | MarkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Mark update
   */
  export type MarkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * The data needed to update a Mark.
     */
    data: XOR<MarkUpdateInput, MarkUncheckedUpdateInput>
    /**
     * Choose, which Mark to update.
     */
    where: MarkWhereUniqueInput
  }

  /**
   * Mark updateMany
   */
  export type MarkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Marks.
     */
    data: XOR<MarkUpdateManyMutationInput, MarkUncheckedUpdateManyInput>
    /**
     * Filter which Marks to update
     */
    where?: MarkWhereInput
    /**
     * Limit how many Marks to update.
     */
    limit?: number
  }

  /**
   * Mark updateManyAndReturn
   */
  export type MarkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * The data used to update Marks.
     */
    data: XOR<MarkUpdateManyMutationInput, MarkUncheckedUpdateManyInput>
    /**
     * Filter which Marks to update
     */
    where?: MarkWhereInput
    /**
     * Limit how many Marks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Mark upsert
   */
  export type MarkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * The filter to search for the Mark to update in case it exists.
     */
    where: MarkWhereUniqueInput
    /**
     * In case the Mark found by the `where` argument doesn't exist, create a new Mark with this data.
     */
    create: XOR<MarkCreateInput, MarkUncheckedCreateInput>
    /**
     * In case the Mark was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MarkUpdateInput, MarkUncheckedUpdateInput>
  }

  /**
   * Mark delete
   */
  export type MarkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
    /**
     * Filter which Mark to delete.
     */
    where: MarkWhereUniqueInput
  }

  /**
   * Mark deleteMany
   */
  export type MarkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Marks to delete
     */
    where?: MarkWhereInput
    /**
     * Limit how many Marks to delete.
     */
    limit?: number
  }

  /**
   * Mark.assessment
   */
  export type Mark$assessmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    where?: AssessmentWhereInput
  }

  /**
   * Mark without action
   */
  export type MarkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mark
     */
    select?: MarkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mark
     */
    omit?: MarkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarkInclude<ExtArgs> | null
  }


  /**
   * Model Attendance
   */

  export type AggregateAttendance = {
    _count: AttendanceCountAggregateOutputType | null
    _avg: AttendanceAvgAggregateOutputType | null
    _sum: AttendanceSumAggregateOutputType | null
    _min: AttendanceMinAggregateOutputType | null
    _max: AttendanceMaxAggregateOutputType | null
  }

  export type AttendanceAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
    recordedById: number | null
  }

  export type AttendanceSumAggregateOutputType = {
    id: number | null
    studentId: number | null
    recordedById: number | null
  }

  export type AttendanceMinAggregateOutputType = {
    id: number | null
    studentId: number | null
    date: Date | null
    status: string | null
    recordedById: number | null
  }

  export type AttendanceMaxAggregateOutputType = {
    id: number | null
    studentId: number | null
    date: Date | null
    status: string | null
    recordedById: number | null
  }

  export type AttendanceCountAggregateOutputType = {
    id: number
    studentId: number
    date: number
    status: number
    recordedById: number
    _all: number
  }


  export type AttendanceAvgAggregateInputType = {
    id?: true
    studentId?: true
    recordedById?: true
  }

  export type AttendanceSumAggregateInputType = {
    id?: true
    studentId?: true
    recordedById?: true
  }

  export type AttendanceMinAggregateInputType = {
    id?: true
    studentId?: true
    date?: true
    status?: true
    recordedById?: true
  }

  export type AttendanceMaxAggregateInputType = {
    id?: true
    studentId?: true
    date?: true
    status?: true
    recordedById?: true
  }

  export type AttendanceCountAggregateInputType = {
    id?: true
    studentId?: true
    date?: true
    status?: true
    recordedById?: true
    _all?: true
  }

  export type AttendanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attendance to aggregate.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Attendances
    **/
    _count?: true | AttendanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AttendanceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AttendanceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AttendanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AttendanceMaxAggregateInputType
  }

  export type GetAttendanceAggregateType<T extends AttendanceAggregateArgs> = {
        [P in keyof T & keyof AggregateAttendance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttendance[P]>
      : GetScalarType<T[P], AggregateAttendance[P]>
  }




  export type AttendanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceWhereInput
    orderBy?: AttendanceOrderByWithAggregationInput | AttendanceOrderByWithAggregationInput[]
    by: AttendanceScalarFieldEnum[] | AttendanceScalarFieldEnum
    having?: AttendanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AttendanceCountAggregateInputType | true
    _avg?: AttendanceAvgAggregateInputType
    _sum?: AttendanceSumAggregateInputType
    _min?: AttendanceMinAggregateInputType
    _max?: AttendanceMaxAggregateInputType
  }

  export type AttendanceGroupByOutputType = {
    id: number
    studentId: number
    date: Date
    status: string
    recordedById: number | null
    _count: AttendanceCountAggregateOutputType | null
    _avg: AttendanceAvgAggregateOutputType | null
    _sum: AttendanceSumAggregateOutputType | null
    _min: AttendanceMinAggregateOutputType | null
    _max: AttendanceMaxAggregateOutputType | null
  }

  type GetAttendanceGroupByPayload<T extends AttendanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AttendanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AttendanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AttendanceGroupByOutputType[P]>
            : GetScalarType<T[P], AttendanceGroupByOutputType[P]>
        }
      >
    >


  export type AttendanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    date?: boolean
    status?: boolean
    recordedById?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }, ExtArgs["result"]["attendance"]>

  export type AttendanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    date?: boolean
    status?: boolean
    recordedById?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }, ExtArgs["result"]["attendance"]>

  export type AttendanceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    date?: boolean
    status?: boolean
    recordedById?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }, ExtArgs["result"]["attendance"]>

  export type AttendanceSelectScalar = {
    id?: boolean
    studentId?: boolean
    date?: boolean
    status?: boolean
    recordedById?: boolean
  }

  export type AttendanceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "studentId" | "date" | "status" | "recordedById", ExtArgs["result"]["attendance"]>
  export type AttendanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }
  export type AttendanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }
  export type AttendanceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    recordedBy?: boolean | Attendance$recordedByArgs<ExtArgs>
  }

  export type $AttendancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Attendance"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
      recordedBy: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      studentId: number
      date: Date
      status: string
      recordedById: number | null
    }, ExtArgs["result"]["attendance"]>
    composites: {}
  }

  type AttendanceGetPayload<S extends boolean | null | undefined | AttendanceDefaultArgs> = $Result.GetResult<Prisma.$AttendancePayload, S>

  type AttendanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AttendanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AttendanceCountAggregateInputType | true
    }

  export interface AttendanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Attendance'], meta: { name: 'Attendance' } }
    /**
     * Find zero or one Attendance that matches the filter.
     * @param {AttendanceFindUniqueArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AttendanceFindUniqueArgs>(args: SelectSubset<T, AttendanceFindUniqueArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Attendance that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AttendanceFindUniqueOrThrowArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AttendanceFindUniqueOrThrowArgs>(args: SelectSubset<T, AttendanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindFirstArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AttendanceFindFirstArgs>(args?: SelectSubset<T, AttendanceFindFirstArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindFirstOrThrowArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AttendanceFindFirstOrThrowArgs>(args?: SelectSubset<T, AttendanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Attendances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Attendances
     * const attendances = await prisma.attendance.findMany()
     * 
     * // Get first 10 Attendances
     * const attendances = await prisma.attendance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attendanceWithIdOnly = await prisma.attendance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AttendanceFindManyArgs>(args?: SelectSubset<T, AttendanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Attendance.
     * @param {AttendanceCreateArgs} args - Arguments to create a Attendance.
     * @example
     * // Create one Attendance
     * const Attendance = await prisma.attendance.create({
     *   data: {
     *     // ... data to create a Attendance
     *   }
     * })
     * 
     */
    create<T extends AttendanceCreateArgs>(args: SelectSubset<T, AttendanceCreateArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Attendances.
     * @param {AttendanceCreateManyArgs} args - Arguments to create many Attendances.
     * @example
     * // Create many Attendances
     * const attendance = await prisma.attendance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AttendanceCreateManyArgs>(args?: SelectSubset<T, AttendanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Attendances and returns the data saved in the database.
     * @param {AttendanceCreateManyAndReturnArgs} args - Arguments to create many Attendances.
     * @example
     * // Create many Attendances
     * const attendance = await prisma.attendance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Attendances and only return the `id`
     * const attendanceWithIdOnly = await prisma.attendance.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AttendanceCreateManyAndReturnArgs>(args?: SelectSubset<T, AttendanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Attendance.
     * @param {AttendanceDeleteArgs} args - Arguments to delete one Attendance.
     * @example
     * // Delete one Attendance
     * const Attendance = await prisma.attendance.delete({
     *   where: {
     *     // ... filter to delete one Attendance
     *   }
     * })
     * 
     */
    delete<T extends AttendanceDeleteArgs>(args: SelectSubset<T, AttendanceDeleteArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Attendance.
     * @param {AttendanceUpdateArgs} args - Arguments to update one Attendance.
     * @example
     * // Update one Attendance
     * const attendance = await prisma.attendance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AttendanceUpdateArgs>(args: SelectSubset<T, AttendanceUpdateArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Attendances.
     * @param {AttendanceDeleteManyArgs} args - Arguments to filter Attendances to delete.
     * @example
     * // Delete a few Attendances
     * const { count } = await prisma.attendance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AttendanceDeleteManyArgs>(args?: SelectSubset<T, AttendanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Attendances
     * const attendance = await prisma.attendance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AttendanceUpdateManyArgs>(args: SelectSubset<T, AttendanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendances and returns the data updated in the database.
     * @param {AttendanceUpdateManyAndReturnArgs} args - Arguments to update many Attendances.
     * @example
     * // Update many Attendances
     * const attendance = await prisma.attendance.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Attendances and only return the `id`
     * const attendanceWithIdOnly = await prisma.attendance.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AttendanceUpdateManyAndReturnArgs>(args: SelectSubset<T, AttendanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Attendance.
     * @param {AttendanceUpsertArgs} args - Arguments to update or create a Attendance.
     * @example
     * // Update or create a Attendance
     * const attendance = await prisma.attendance.upsert({
     *   create: {
     *     // ... data to create a Attendance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Attendance we want to update
     *   }
     * })
     */
    upsert<T extends AttendanceUpsertArgs>(args: SelectSubset<T, AttendanceUpsertArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Attendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceCountArgs} args - Arguments to filter Attendances to count.
     * @example
     * // Count the number of Attendances
     * const count = await prisma.attendance.count({
     *   where: {
     *     // ... the filter for the Attendances we want to count
     *   }
     * })
    **/
    count<T extends AttendanceCountArgs>(
      args?: Subset<T, AttendanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AttendanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Attendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AttendanceAggregateArgs>(args: Subset<T, AttendanceAggregateArgs>): Prisma.PrismaPromise<GetAttendanceAggregateType<T>>

    /**
     * Group by Attendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AttendanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AttendanceGroupByArgs['orderBy'] }
        : { orderBy?: AttendanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AttendanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Attendance model
   */
  readonly fields: AttendanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Attendance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AttendanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    recordedBy<T extends Attendance$recordedByArgs<ExtArgs> = {}>(args?: Subset<T, Attendance$recordedByArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Attendance model
   */
  interface AttendanceFieldRefs {
    readonly id: FieldRef<"Attendance", 'Int'>
    readonly studentId: FieldRef<"Attendance", 'Int'>
    readonly date: FieldRef<"Attendance", 'DateTime'>
    readonly status: FieldRef<"Attendance", 'String'>
    readonly recordedById: FieldRef<"Attendance", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Attendance findUnique
   */
  export type AttendanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance findUniqueOrThrow
   */
  export type AttendanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance findFirst
   */
  export type AttendanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attendances.
     */
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance findFirstOrThrow
   */
  export type AttendanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attendances.
     */
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance findMany
   */
  export type AttendanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendances to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attendances.
     */
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance create
   */
  export type AttendanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The data needed to create a Attendance.
     */
    data: XOR<AttendanceCreateInput, AttendanceUncheckedCreateInput>
  }

  /**
   * Attendance createMany
   */
  export type AttendanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Attendances.
     */
    data: AttendanceCreateManyInput | AttendanceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Attendance createManyAndReturn
   */
  export type AttendanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * The data used to create many Attendances.
     */
    data: AttendanceCreateManyInput | AttendanceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Attendance update
   */
  export type AttendanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The data needed to update a Attendance.
     */
    data: XOR<AttendanceUpdateInput, AttendanceUncheckedUpdateInput>
    /**
     * Choose, which Attendance to update.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance updateMany
   */
  export type AttendanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Attendances.
     */
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyInput>
    /**
     * Filter which Attendances to update
     */
    where?: AttendanceWhereInput
    /**
     * Limit how many Attendances to update.
     */
    limit?: number
  }

  /**
   * Attendance updateManyAndReturn
   */
  export type AttendanceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * The data used to update Attendances.
     */
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyInput>
    /**
     * Filter which Attendances to update
     */
    where?: AttendanceWhereInput
    /**
     * Limit how many Attendances to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Attendance upsert
   */
  export type AttendanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The filter to search for the Attendance to update in case it exists.
     */
    where: AttendanceWhereUniqueInput
    /**
     * In case the Attendance found by the `where` argument doesn't exist, create a new Attendance with this data.
     */
    create: XOR<AttendanceCreateInput, AttendanceUncheckedCreateInput>
    /**
     * In case the Attendance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AttendanceUpdateInput, AttendanceUncheckedUpdateInput>
  }

  /**
   * Attendance delete
   */
  export type AttendanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter which Attendance to delete.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance deleteMany
   */
  export type AttendanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attendances to delete
     */
    where?: AttendanceWhereInput
    /**
     * Limit how many Attendances to delete.
     */
    limit?: number
  }

  /**
   * Attendance.recordedBy
   */
  export type Attendance$recordedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Attendance without action
   */
  export type AttendanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attendance
     */
    omit?: AttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
  }


  /**
   * Model FeePayment
   */

  export type AggregateFeePayment = {
    _count: FeePaymentCountAggregateOutputType | null
    _avg: FeePaymentAvgAggregateOutputType | null
    _sum: FeePaymentSumAggregateOutputType | null
    _min: FeePaymentMinAggregateOutputType | null
    _max: FeePaymentMaxAggregateOutputType | null
  }

  export type FeePaymentAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    amount: Decimal | null
  }

  export type FeePaymentSumAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    amount: Decimal | null
  }

  export type FeePaymentMinAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    amount: Decimal | null
    date: Date | null
    receiptNumber: string | null
    idempotencyKey: string | null
  }

  export type FeePaymentMaxAggregateOutputType = {
    id: number | null
    studentId: number | null
    assessmentId: number | null
    amount: Decimal | null
    date: Date | null
    receiptNumber: string | null
    idempotencyKey: string | null
  }

  export type FeePaymentCountAggregateOutputType = {
    id: number
    studentId: number
    assessmentId: number
    amount: number
    date: number
    receiptNumber: number
    idempotencyKey: number
    _all: number
  }


  export type FeePaymentAvgAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    amount?: true
  }

  export type FeePaymentSumAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    amount?: true
  }

  export type FeePaymentMinAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    amount?: true
    date?: true
    receiptNumber?: true
    idempotencyKey?: true
  }

  export type FeePaymentMaxAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    amount?: true
    date?: true
    receiptNumber?: true
    idempotencyKey?: true
  }

  export type FeePaymentCountAggregateInputType = {
    id?: true
    studentId?: true
    assessmentId?: true
    amount?: true
    date?: true
    receiptNumber?: true
    idempotencyKey?: true
    _all?: true
  }

  export type FeePaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeePayment to aggregate.
     */
    where?: FeePaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeePayments to fetch.
     */
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FeePaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeePayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeePayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FeePayments
    **/
    _count?: true | FeePaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FeePaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FeePaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FeePaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FeePaymentMaxAggregateInputType
  }

  export type GetFeePaymentAggregateType<T extends FeePaymentAggregateArgs> = {
        [P in keyof T & keyof AggregateFeePayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFeePayment[P]>
      : GetScalarType<T[P], AggregateFeePayment[P]>
  }




  export type FeePaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FeePaymentWhereInput
    orderBy?: FeePaymentOrderByWithAggregationInput | FeePaymentOrderByWithAggregationInput[]
    by: FeePaymentScalarFieldEnum[] | FeePaymentScalarFieldEnum
    having?: FeePaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FeePaymentCountAggregateInputType | true
    _avg?: FeePaymentAvgAggregateInputType
    _sum?: FeePaymentSumAggregateInputType
    _min?: FeePaymentMinAggregateInputType
    _max?: FeePaymentMaxAggregateInputType
  }

  export type FeePaymentGroupByOutputType = {
    id: number
    studentId: number
    assessmentId: number
    amount: Decimal
    date: Date
    receiptNumber: string
    idempotencyKey: string | null
    _count: FeePaymentCountAggregateOutputType | null
    _avg: FeePaymentAvgAggregateOutputType | null
    _sum: FeePaymentSumAggregateOutputType | null
    _min: FeePaymentMinAggregateOutputType | null
    _max: FeePaymentMaxAggregateOutputType | null
  }

  type GetFeePaymentGroupByPayload<T extends FeePaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FeePaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FeePaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FeePaymentGroupByOutputType[P]>
            : GetScalarType<T[P], FeePaymentGroupByOutputType[P]>
        }
      >
    >


  export type FeePaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    amount?: boolean
    date?: boolean
    receiptNumber?: boolean
    idempotencyKey?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["feePayment"]>

  export type FeePaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    amount?: boolean
    date?: boolean
    receiptNumber?: boolean
    idempotencyKey?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["feePayment"]>

  export type FeePaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    amount?: boolean
    date?: boolean
    receiptNumber?: boolean
    idempotencyKey?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["feePayment"]>

  export type FeePaymentSelectScalar = {
    id?: boolean
    studentId?: boolean
    assessmentId?: boolean
    amount?: boolean
    date?: boolean
    receiptNumber?: boolean
    idempotencyKey?: boolean
  }

  export type FeePaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "studentId" | "assessmentId" | "amount" | "date" | "receiptNumber" | "idempotencyKey", ExtArgs["result"]["feePayment"]>
  export type FeePaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }
  export type FeePaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }
  export type FeePaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    assessment?: boolean | FeeAssessmentDefaultArgs<ExtArgs>
  }

  export type $FeePaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FeePayment"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
      assessment: Prisma.$FeeAssessmentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      studentId: number
      assessmentId: number
      amount: Prisma.Decimal
      date: Date
      receiptNumber: string
      idempotencyKey: string | null
    }, ExtArgs["result"]["feePayment"]>
    composites: {}
  }

  type FeePaymentGetPayload<S extends boolean | null | undefined | FeePaymentDefaultArgs> = $Result.GetResult<Prisma.$FeePaymentPayload, S>

  type FeePaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FeePaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FeePaymentCountAggregateInputType | true
    }

  export interface FeePaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FeePayment'], meta: { name: 'FeePayment' } }
    /**
     * Find zero or one FeePayment that matches the filter.
     * @param {FeePaymentFindUniqueArgs} args - Arguments to find a FeePayment
     * @example
     * // Get one FeePayment
     * const feePayment = await prisma.feePayment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FeePaymentFindUniqueArgs>(args: SelectSubset<T, FeePaymentFindUniqueArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FeePayment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FeePaymentFindUniqueOrThrowArgs} args - Arguments to find a FeePayment
     * @example
     * // Get one FeePayment
     * const feePayment = await prisma.feePayment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FeePaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, FeePaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeePayment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentFindFirstArgs} args - Arguments to find a FeePayment
     * @example
     * // Get one FeePayment
     * const feePayment = await prisma.feePayment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FeePaymentFindFirstArgs>(args?: SelectSubset<T, FeePaymentFindFirstArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeePayment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentFindFirstOrThrowArgs} args - Arguments to find a FeePayment
     * @example
     * // Get one FeePayment
     * const feePayment = await prisma.feePayment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FeePaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, FeePaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FeePayments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FeePayments
     * const feePayments = await prisma.feePayment.findMany()
     * 
     * // Get first 10 FeePayments
     * const feePayments = await prisma.feePayment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const feePaymentWithIdOnly = await prisma.feePayment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FeePaymentFindManyArgs>(args?: SelectSubset<T, FeePaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FeePayment.
     * @param {FeePaymentCreateArgs} args - Arguments to create a FeePayment.
     * @example
     * // Create one FeePayment
     * const FeePayment = await prisma.feePayment.create({
     *   data: {
     *     // ... data to create a FeePayment
     *   }
     * })
     * 
     */
    create<T extends FeePaymentCreateArgs>(args: SelectSubset<T, FeePaymentCreateArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FeePayments.
     * @param {FeePaymentCreateManyArgs} args - Arguments to create many FeePayments.
     * @example
     * // Create many FeePayments
     * const feePayment = await prisma.feePayment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FeePaymentCreateManyArgs>(args?: SelectSubset<T, FeePaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FeePayments and returns the data saved in the database.
     * @param {FeePaymentCreateManyAndReturnArgs} args - Arguments to create many FeePayments.
     * @example
     * // Create many FeePayments
     * const feePayment = await prisma.feePayment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FeePayments and only return the `id`
     * const feePaymentWithIdOnly = await prisma.feePayment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FeePaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, FeePaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FeePayment.
     * @param {FeePaymentDeleteArgs} args - Arguments to delete one FeePayment.
     * @example
     * // Delete one FeePayment
     * const FeePayment = await prisma.feePayment.delete({
     *   where: {
     *     // ... filter to delete one FeePayment
     *   }
     * })
     * 
     */
    delete<T extends FeePaymentDeleteArgs>(args: SelectSubset<T, FeePaymentDeleteArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FeePayment.
     * @param {FeePaymentUpdateArgs} args - Arguments to update one FeePayment.
     * @example
     * // Update one FeePayment
     * const feePayment = await prisma.feePayment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FeePaymentUpdateArgs>(args: SelectSubset<T, FeePaymentUpdateArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FeePayments.
     * @param {FeePaymentDeleteManyArgs} args - Arguments to filter FeePayments to delete.
     * @example
     * // Delete a few FeePayments
     * const { count } = await prisma.feePayment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FeePaymentDeleteManyArgs>(args?: SelectSubset<T, FeePaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeePayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FeePayments
     * const feePayment = await prisma.feePayment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FeePaymentUpdateManyArgs>(args: SelectSubset<T, FeePaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeePayments and returns the data updated in the database.
     * @param {FeePaymentUpdateManyAndReturnArgs} args - Arguments to update many FeePayments.
     * @example
     * // Update many FeePayments
     * const feePayment = await prisma.feePayment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FeePayments and only return the `id`
     * const feePaymentWithIdOnly = await prisma.feePayment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FeePaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, FeePaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FeePayment.
     * @param {FeePaymentUpsertArgs} args - Arguments to update or create a FeePayment.
     * @example
     * // Update or create a FeePayment
     * const feePayment = await prisma.feePayment.upsert({
     *   create: {
     *     // ... data to create a FeePayment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FeePayment we want to update
     *   }
     * })
     */
    upsert<T extends FeePaymentUpsertArgs>(args: SelectSubset<T, FeePaymentUpsertArgs<ExtArgs>>): Prisma__FeePaymentClient<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FeePayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentCountArgs} args - Arguments to filter FeePayments to count.
     * @example
     * // Count the number of FeePayments
     * const count = await prisma.feePayment.count({
     *   where: {
     *     // ... the filter for the FeePayments we want to count
     *   }
     * })
    **/
    count<T extends FeePaymentCountArgs>(
      args?: Subset<T, FeePaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FeePaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FeePayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FeePaymentAggregateArgs>(args: Subset<T, FeePaymentAggregateArgs>): Prisma.PrismaPromise<GetFeePaymentAggregateType<T>>

    /**
     * Group by FeePayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeePaymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FeePaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FeePaymentGroupByArgs['orderBy'] }
        : { orderBy?: FeePaymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FeePaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFeePaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FeePayment model
   */
  readonly fields: FeePaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FeePayment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FeePaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    assessment<T extends FeeAssessmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FeeAssessmentDefaultArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FeePayment model
   */
  interface FeePaymentFieldRefs {
    readonly id: FieldRef<"FeePayment", 'Int'>
    readonly studentId: FieldRef<"FeePayment", 'Int'>
    readonly assessmentId: FieldRef<"FeePayment", 'Int'>
    readonly amount: FieldRef<"FeePayment", 'Decimal'>
    readonly date: FieldRef<"FeePayment", 'DateTime'>
    readonly receiptNumber: FieldRef<"FeePayment", 'String'>
    readonly idempotencyKey: FieldRef<"FeePayment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FeePayment findUnique
   */
  export type FeePaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter, which FeePayment to fetch.
     */
    where: FeePaymentWhereUniqueInput
  }

  /**
   * FeePayment findUniqueOrThrow
   */
  export type FeePaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter, which FeePayment to fetch.
     */
    where: FeePaymentWhereUniqueInput
  }

  /**
   * FeePayment findFirst
   */
  export type FeePaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter, which FeePayment to fetch.
     */
    where?: FeePaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeePayments to fetch.
     */
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeePayments.
     */
    cursor?: FeePaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeePayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeePayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeePayments.
     */
    distinct?: FeePaymentScalarFieldEnum | FeePaymentScalarFieldEnum[]
  }

  /**
   * FeePayment findFirstOrThrow
   */
  export type FeePaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter, which FeePayment to fetch.
     */
    where?: FeePaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeePayments to fetch.
     */
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeePayments.
     */
    cursor?: FeePaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeePayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeePayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeePayments.
     */
    distinct?: FeePaymentScalarFieldEnum | FeePaymentScalarFieldEnum[]
  }

  /**
   * FeePayment findMany
   */
  export type FeePaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter, which FeePayments to fetch.
     */
    where?: FeePaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeePayments to fetch.
     */
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FeePayments.
     */
    cursor?: FeePaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeePayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeePayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeePayments.
     */
    distinct?: FeePaymentScalarFieldEnum | FeePaymentScalarFieldEnum[]
  }

  /**
   * FeePayment create
   */
  export type FeePaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a FeePayment.
     */
    data: XOR<FeePaymentCreateInput, FeePaymentUncheckedCreateInput>
  }

  /**
   * FeePayment createMany
   */
  export type FeePaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FeePayments.
     */
    data: FeePaymentCreateManyInput | FeePaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FeePayment createManyAndReturn
   */
  export type FeePaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * The data used to create many FeePayments.
     */
    data: FeePaymentCreateManyInput | FeePaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FeePayment update
   */
  export type FeePaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a FeePayment.
     */
    data: XOR<FeePaymentUpdateInput, FeePaymentUncheckedUpdateInput>
    /**
     * Choose, which FeePayment to update.
     */
    where: FeePaymentWhereUniqueInput
  }

  /**
   * FeePayment updateMany
   */
  export type FeePaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FeePayments.
     */
    data: XOR<FeePaymentUpdateManyMutationInput, FeePaymentUncheckedUpdateManyInput>
    /**
     * Filter which FeePayments to update
     */
    where?: FeePaymentWhereInput
    /**
     * Limit how many FeePayments to update.
     */
    limit?: number
  }

  /**
   * FeePayment updateManyAndReturn
   */
  export type FeePaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * The data used to update FeePayments.
     */
    data: XOR<FeePaymentUpdateManyMutationInput, FeePaymentUncheckedUpdateManyInput>
    /**
     * Filter which FeePayments to update
     */
    where?: FeePaymentWhereInput
    /**
     * Limit how many FeePayments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FeePayment upsert
   */
  export type FeePaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the FeePayment to update in case it exists.
     */
    where: FeePaymentWhereUniqueInput
    /**
     * In case the FeePayment found by the `where` argument doesn't exist, create a new FeePayment with this data.
     */
    create: XOR<FeePaymentCreateInput, FeePaymentUncheckedCreateInput>
    /**
     * In case the FeePayment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FeePaymentUpdateInput, FeePaymentUncheckedUpdateInput>
  }

  /**
   * FeePayment delete
   */
  export type FeePaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    /**
     * Filter which FeePayment to delete.
     */
    where: FeePaymentWhereUniqueInput
  }

  /**
   * FeePayment deleteMany
   */
  export type FeePaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeePayments to delete
     */
    where?: FeePaymentWhereInput
    /**
     * Limit how many FeePayments to delete.
     */
    limit?: number
  }

  /**
   * FeePayment without action
   */
  export type FeePaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
  }


  /**
   * Model FeeAssessment
   */

  export type AggregateFeeAssessment = {
    _count: FeeAssessmentCountAggregateOutputType | null
    _avg: FeeAssessmentAvgAggregateOutputType | null
    _sum: FeeAssessmentSumAggregateOutputType | null
    _min: FeeAssessmentMinAggregateOutputType | null
    _max: FeeAssessmentMaxAggregateOutputType | null
  }

  export type FeeAssessmentAvgAggregateOutputType = {
    id: number | null
    academicYear: number | null
    amountDue: Decimal | null
  }

  export type FeeAssessmentSumAggregateOutputType = {
    id: number | null
    academicYear: number | null
    amountDue: Decimal | null
  }

  export type FeeAssessmentMinAggregateOutputType = {
    id: number | null
    class: string | null
    term: string | null
    academicYear: number | null
    amountDue: Decimal | null
  }

  export type FeeAssessmentMaxAggregateOutputType = {
    id: number | null
    class: string | null
    term: string | null
    academicYear: number | null
    amountDue: Decimal | null
  }

  export type FeeAssessmentCountAggregateOutputType = {
    id: number
    class: number
    term: number
    academicYear: number
    amountDue: number
    _all: number
  }


  export type FeeAssessmentAvgAggregateInputType = {
    id?: true
    academicYear?: true
    amountDue?: true
  }

  export type FeeAssessmentSumAggregateInputType = {
    id?: true
    academicYear?: true
    amountDue?: true
  }

  export type FeeAssessmentMinAggregateInputType = {
    id?: true
    class?: true
    term?: true
    academicYear?: true
    amountDue?: true
  }

  export type FeeAssessmentMaxAggregateInputType = {
    id?: true
    class?: true
    term?: true
    academicYear?: true
    amountDue?: true
  }

  export type FeeAssessmentCountAggregateInputType = {
    id?: true
    class?: true
    term?: true
    academicYear?: true
    amountDue?: true
    _all?: true
  }

  export type FeeAssessmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeeAssessment to aggregate.
     */
    where?: FeeAssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeAssessments to fetch.
     */
    orderBy?: FeeAssessmentOrderByWithRelationInput | FeeAssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FeeAssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeAssessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeAssessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FeeAssessments
    **/
    _count?: true | FeeAssessmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FeeAssessmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FeeAssessmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FeeAssessmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FeeAssessmentMaxAggregateInputType
  }

  export type GetFeeAssessmentAggregateType<T extends FeeAssessmentAggregateArgs> = {
        [P in keyof T & keyof AggregateFeeAssessment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFeeAssessment[P]>
      : GetScalarType<T[P], AggregateFeeAssessment[P]>
  }




  export type FeeAssessmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FeeAssessmentWhereInput
    orderBy?: FeeAssessmentOrderByWithAggregationInput | FeeAssessmentOrderByWithAggregationInput[]
    by: FeeAssessmentScalarFieldEnum[] | FeeAssessmentScalarFieldEnum
    having?: FeeAssessmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FeeAssessmentCountAggregateInputType | true
    _avg?: FeeAssessmentAvgAggregateInputType
    _sum?: FeeAssessmentSumAggregateInputType
    _min?: FeeAssessmentMinAggregateInputType
    _max?: FeeAssessmentMaxAggregateInputType
  }

  export type FeeAssessmentGroupByOutputType = {
    id: number
    class: string
    term: string
    academicYear: number
    amountDue: Decimal
    _count: FeeAssessmentCountAggregateOutputType | null
    _avg: FeeAssessmentAvgAggregateOutputType | null
    _sum: FeeAssessmentSumAggregateOutputType | null
    _min: FeeAssessmentMinAggregateOutputType | null
    _max: FeeAssessmentMaxAggregateOutputType | null
  }

  type GetFeeAssessmentGroupByPayload<T extends FeeAssessmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FeeAssessmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FeeAssessmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FeeAssessmentGroupByOutputType[P]>
            : GetScalarType<T[P], FeeAssessmentGroupByOutputType[P]>
        }
      >
    >


  export type FeeAssessmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class?: boolean
    term?: boolean
    academicYear?: boolean
    amountDue?: boolean
    payments?: boolean | FeeAssessment$paymentsArgs<ExtArgs>
    _count?: boolean | FeeAssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["feeAssessment"]>

  export type FeeAssessmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class?: boolean
    term?: boolean
    academicYear?: boolean
    amountDue?: boolean
  }, ExtArgs["result"]["feeAssessment"]>

  export type FeeAssessmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class?: boolean
    term?: boolean
    academicYear?: boolean
    amountDue?: boolean
  }, ExtArgs["result"]["feeAssessment"]>

  export type FeeAssessmentSelectScalar = {
    id?: boolean
    class?: boolean
    term?: boolean
    academicYear?: boolean
    amountDue?: boolean
  }

  export type FeeAssessmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "class" | "term" | "academicYear" | "amountDue", ExtArgs["result"]["feeAssessment"]>
  export type FeeAssessmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | FeeAssessment$paymentsArgs<ExtArgs>
    _count?: boolean | FeeAssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FeeAssessmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type FeeAssessmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FeeAssessmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FeeAssessment"
    objects: {
      payments: Prisma.$FeePaymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      class: string
      term: string
      academicYear: number
      amountDue: Prisma.Decimal
    }, ExtArgs["result"]["feeAssessment"]>
    composites: {}
  }

  type FeeAssessmentGetPayload<S extends boolean | null | undefined | FeeAssessmentDefaultArgs> = $Result.GetResult<Prisma.$FeeAssessmentPayload, S>

  type FeeAssessmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FeeAssessmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FeeAssessmentCountAggregateInputType | true
    }

  export interface FeeAssessmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FeeAssessment'], meta: { name: 'FeeAssessment' } }
    /**
     * Find zero or one FeeAssessment that matches the filter.
     * @param {FeeAssessmentFindUniqueArgs} args - Arguments to find a FeeAssessment
     * @example
     * // Get one FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FeeAssessmentFindUniqueArgs>(args: SelectSubset<T, FeeAssessmentFindUniqueArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FeeAssessment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FeeAssessmentFindUniqueOrThrowArgs} args - Arguments to find a FeeAssessment
     * @example
     * // Get one FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FeeAssessmentFindUniqueOrThrowArgs>(args: SelectSubset<T, FeeAssessmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeeAssessment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentFindFirstArgs} args - Arguments to find a FeeAssessment
     * @example
     * // Get one FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FeeAssessmentFindFirstArgs>(args?: SelectSubset<T, FeeAssessmentFindFirstArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FeeAssessment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentFindFirstOrThrowArgs} args - Arguments to find a FeeAssessment
     * @example
     * // Get one FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FeeAssessmentFindFirstOrThrowArgs>(args?: SelectSubset<T, FeeAssessmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FeeAssessments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FeeAssessments
     * const feeAssessments = await prisma.feeAssessment.findMany()
     * 
     * // Get first 10 FeeAssessments
     * const feeAssessments = await prisma.feeAssessment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const feeAssessmentWithIdOnly = await prisma.feeAssessment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FeeAssessmentFindManyArgs>(args?: SelectSubset<T, FeeAssessmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FeeAssessment.
     * @param {FeeAssessmentCreateArgs} args - Arguments to create a FeeAssessment.
     * @example
     * // Create one FeeAssessment
     * const FeeAssessment = await prisma.feeAssessment.create({
     *   data: {
     *     // ... data to create a FeeAssessment
     *   }
     * })
     * 
     */
    create<T extends FeeAssessmentCreateArgs>(args: SelectSubset<T, FeeAssessmentCreateArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FeeAssessments.
     * @param {FeeAssessmentCreateManyArgs} args - Arguments to create many FeeAssessments.
     * @example
     * // Create many FeeAssessments
     * const feeAssessment = await prisma.feeAssessment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FeeAssessmentCreateManyArgs>(args?: SelectSubset<T, FeeAssessmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FeeAssessments and returns the data saved in the database.
     * @param {FeeAssessmentCreateManyAndReturnArgs} args - Arguments to create many FeeAssessments.
     * @example
     * // Create many FeeAssessments
     * const feeAssessment = await prisma.feeAssessment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FeeAssessments and only return the `id`
     * const feeAssessmentWithIdOnly = await prisma.feeAssessment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FeeAssessmentCreateManyAndReturnArgs>(args?: SelectSubset<T, FeeAssessmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FeeAssessment.
     * @param {FeeAssessmentDeleteArgs} args - Arguments to delete one FeeAssessment.
     * @example
     * // Delete one FeeAssessment
     * const FeeAssessment = await prisma.feeAssessment.delete({
     *   where: {
     *     // ... filter to delete one FeeAssessment
     *   }
     * })
     * 
     */
    delete<T extends FeeAssessmentDeleteArgs>(args: SelectSubset<T, FeeAssessmentDeleteArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FeeAssessment.
     * @param {FeeAssessmentUpdateArgs} args - Arguments to update one FeeAssessment.
     * @example
     * // Update one FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FeeAssessmentUpdateArgs>(args: SelectSubset<T, FeeAssessmentUpdateArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FeeAssessments.
     * @param {FeeAssessmentDeleteManyArgs} args - Arguments to filter FeeAssessments to delete.
     * @example
     * // Delete a few FeeAssessments
     * const { count } = await prisma.feeAssessment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FeeAssessmentDeleteManyArgs>(args?: SelectSubset<T, FeeAssessmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeeAssessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FeeAssessments
     * const feeAssessment = await prisma.feeAssessment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FeeAssessmentUpdateManyArgs>(args: SelectSubset<T, FeeAssessmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FeeAssessments and returns the data updated in the database.
     * @param {FeeAssessmentUpdateManyAndReturnArgs} args - Arguments to update many FeeAssessments.
     * @example
     * // Update many FeeAssessments
     * const feeAssessment = await prisma.feeAssessment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FeeAssessments and only return the `id`
     * const feeAssessmentWithIdOnly = await prisma.feeAssessment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FeeAssessmentUpdateManyAndReturnArgs>(args: SelectSubset<T, FeeAssessmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FeeAssessment.
     * @param {FeeAssessmentUpsertArgs} args - Arguments to update or create a FeeAssessment.
     * @example
     * // Update or create a FeeAssessment
     * const feeAssessment = await prisma.feeAssessment.upsert({
     *   create: {
     *     // ... data to create a FeeAssessment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FeeAssessment we want to update
     *   }
     * })
     */
    upsert<T extends FeeAssessmentUpsertArgs>(args: SelectSubset<T, FeeAssessmentUpsertArgs<ExtArgs>>): Prisma__FeeAssessmentClient<$Result.GetResult<Prisma.$FeeAssessmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FeeAssessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentCountArgs} args - Arguments to filter FeeAssessments to count.
     * @example
     * // Count the number of FeeAssessments
     * const count = await prisma.feeAssessment.count({
     *   where: {
     *     // ... the filter for the FeeAssessments we want to count
     *   }
     * })
    **/
    count<T extends FeeAssessmentCountArgs>(
      args?: Subset<T, FeeAssessmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FeeAssessmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FeeAssessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FeeAssessmentAggregateArgs>(args: Subset<T, FeeAssessmentAggregateArgs>): Prisma.PrismaPromise<GetFeeAssessmentAggregateType<T>>

    /**
     * Group by FeeAssessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FeeAssessmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FeeAssessmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FeeAssessmentGroupByArgs['orderBy'] }
        : { orderBy?: FeeAssessmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FeeAssessmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFeeAssessmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FeeAssessment model
   */
  readonly fields: FeeAssessmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FeeAssessment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FeeAssessmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payments<T extends FeeAssessment$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, FeeAssessment$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FeePaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FeeAssessment model
   */
  interface FeeAssessmentFieldRefs {
    readonly id: FieldRef<"FeeAssessment", 'Int'>
    readonly class: FieldRef<"FeeAssessment", 'String'>
    readonly term: FieldRef<"FeeAssessment", 'String'>
    readonly academicYear: FieldRef<"FeeAssessment", 'Int'>
    readonly amountDue: FieldRef<"FeeAssessment", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * FeeAssessment findUnique
   */
  export type FeeAssessmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter, which FeeAssessment to fetch.
     */
    where: FeeAssessmentWhereUniqueInput
  }

  /**
   * FeeAssessment findUniqueOrThrow
   */
  export type FeeAssessmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter, which FeeAssessment to fetch.
     */
    where: FeeAssessmentWhereUniqueInput
  }

  /**
   * FeeAssessment findFirst
   */
  export type FeeAssessmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter, which FeeAssessment to fetch.
     */
    where?: FeeAssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeAssessments to fetch.
     */
    orderBy?: FeeAssessmentOrderByWithRelationInput | FeeAssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeeAssessments.
     */
    cursor?: FeeAssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeAssessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeAssessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeeAssessments.
     */
    distinct?: FeeAssessmentScalarFieldEnum | FeeAssessmentScalarFieldEnum[]
  }

  /**
   * FeeAssessment findFirstOrThrow
   */
  export type FeeAssessmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter, which FeeAssessment to fetch.
     */
    where?: FeeAssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeAssessments to fetch.
     */
    orderBy?: FeeAssessmentOrderByWithRelationInput | FeeAssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FeeAssessments.
     */
    cursor?: FeeAssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeAssessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeAssessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeeAssessments.
     */
    distinct?: FeeAssessmentScalarFieldEnum | FeeAssessmentScalarFieldEnum[]
  }

  /**
   * FeeAssessment findMany
   */
  export type FeeAssessmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter, which FeeAssessments to fetch.
     */
    where?: FeeAssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FeeAssessments to fetch.
     */
    orderBy?: FeeAssessmentOrderByWithRelationInput | FeeAssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FeeAssessments.
     */
    cursor?: FeeAssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FeeAssessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FeeAssessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FeeAssessments.
     */
    distinct?: FeeAssessmentScalarFieldEnum | FeeAssessmentScalarFieldEnum[]
  }

  /**
   * FeeAssessment create
   */
  export type FeeAssessmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * The data needed to create a FeeAssessment.
     */
    data: XOR<FeeAssessmentCreateInput, FeeAssessmentUncheckedCreateInput>
  }

  /**
   * FeeAssessment createMany
   */
  export type FeeAssessmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FeeAssessments.
     */
    data: FeeAssessmentCreateManyInput | FeeAssessmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FeeAssessment createManyAndReturn
   */
  export type FeeAssessmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * The data used to create many FeeAssessments.
     */
    data: FeeAssessmentCreateManyInput | FeeAssessmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FeeAssessment update
   */
  export type FeeAssessmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * The data needed to update a FeeAssessment.
     */
    data: XOR<FeeAssessmentUpdateInput, FeeAssessmentUncheckedUpdateInput>
    /**
     * Choose, which FeeAssessment to update.
     */
    where: FeeAssessmentWhereUniqueInput
  }

  /**
   * FeeAssessment updateMany
   */
  export type FeeAssessmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FeeAssessments.
     */
    data: XOR<FeeAssessmentUpdateManyMutationInput, FeeAssessmentUncheckedUpdateManyInput>
    /**
     * Filter which FeeAssessments to update
     */
    where?: FeeAssessmentWhereInput
    /**
     * Limit how many FeeAssessments to update.
     */
    limit?: number
  }

  /**
   * FeeAssessment updateManyAndReturn
   */
  export type FeeAssessmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * The data used to update FeeAssessments.
     */
    data: XOR<FeeAssessmentUpdateManyMutationInput, FeeAssessmentUncheckedUpdateManyInput>
    /**
     * Filter which FeeAssessments to update
     */
    where?: FeeAssessmentWhereInput
    /**
     * Limit how many FeeAssessments to update.
     */
    limit?: number
  }

  /**
   * FeeAssessment upsert
   */
  export type FeeAssessmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * The filter to search for the FeeAssessment to update in case it exists.
     */
    where: FeeAssessmentWhereUniqueInput
    /**
     * In case the FeeAssessment found by the `where` argument doesn't exist, create a new FeeAssessment with this data.
     */
    create: XOR<FeeAssessmentCreateInput, FeeAssessmentUncheckedCreateInput>
    /**
     * In case the FeeAssessment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FeeAssessmentUpdateInput, FeeAssessmentUncheckedUpdateInput>
  }

  /**
   * FeeAssessment delete
   */
  export type FeeAssessmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
    /**
     * Filter which FeeAssessment to delete.
     */
    where: FeeAssessmentWhereUniqueInput
  }

  /**
   * FeeAssessment deleteMany
   */
  export type FeeAssessmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FeeAssessments to delete
     */
    where?: FeeAssessmentWhereInput
    /**
     * Limit how many FeeAssessments to delete.
     */
    limit?: number
  }

  /**
   * FeeAssessment.payments
   */
  export type FeeAssessment$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeePayment
     */
    select?: FeePaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeePayment
     */
    omit?: FeePaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeePaymentInclude<ExtArgs> | null
    where?: FeePaymentWhereInput
    orderBy?: FeePaymentOrderByWithRelationInput | FeePaymentOrderByWithRelationInput[]
    cursor?: FeePaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FeePaymentScalarFieldEnum | FeePaymentScalarFieldEnum[]
  }

  /**
   * FeeAssessment without action
   */
  export type FeeAssessmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FeeAssessment
     */
    select?: FeeAssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FeeAssessment
     */
    omit?: FeeAssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FeeAssessmentInclude<ExtArgs> | null
  }


  /**
   * Model AcademicYear
   */

  export type AggregateAcademicYear = {
    _count: AcademicYearCountAggregateOutputType | null
    _avg: AcademicYearAvgAggregateOutputType | null
    _sum: AcademicYearSumAggregateOutputType | null
    _min: AcademicYearMinAggregateOutputType | null
    _max: AcademicYearMaxAggregateOutputType | null
  }

  export type AcademicYearAvgAggregateOutputType = {
    id: number | null
    year: number | null
  }

  export type AcademicYearSumAggregateOutputType = {
    id: number | null
    year: number | null
  }

  export type AcademicYearMinAggregateOutputType = {
    id: number | null
    year: number | null
    startDate: Date | null
    endDate: Date | null
    isCurrent: boolean | null
    isClosed: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AcademicYearMaxAggregateOutputType = {
    id: number | null
    year: number | null
    startDate: Date | null
    endDate: Date | null
    isCurrent: boolean | null
    isClosed: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AcademicYearCountAggregateOutputType = {
    id: number
    year: number
    startDate: number
    endDate: number
    isCurrent: number
    isClosed: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AcademicYearAvgAggregateInputType = {
    id?: true
    year?: true
  }

  export type AcademicYearSumAggregateInputType = {
    id?: true
    year?: true
  }

  export type AcademicYearMinAggregateInputType = {
    id?: true
    year?: true
    startDate?: true
    endDate?: true
    isCurrent?: true
    isClosed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AcademicYearMaxAggregateInputType = {
    id?: true
    year?: true
    startDate?: true
    endDate?: true
    isCurrent?: true
    isClosed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AcademicYearCountAggregateInputType = {
    id?: true
    year?: true
    startDate?: true
    endDate?: true
    isCurrent?: true
    isClosed?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AcademicYearAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicYear to aggregate.
     */
    where?: AcademicYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicYears to fetch.
     */
    orderBy?: AcademicYearOrderByWithRelationInput | AcademicYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AcademicYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AcademicYears
    **/
    _count?: true | AcademicYearCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AcademicYearAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AcademicYearSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AcademicYearMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AcademicYearMaxAggregateInputType
  }

  export type GetAcademicYearAggregateType<T extends AcademicYearAggregateArgs> = {
        [P in keyof T & keyof AggregateAcademicYear]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAcademicYear[P]>
      : GetScalarType<T[P], AggregateAcademicYear[P]>
  }




  export type AcademicYearGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicYearWhereInput
    orderBy?: AcademicYearOrderByWithAggregationInput | AcademicYearOrderByWithAggregationInput[]
    by: AcademicYearScalarFieldEnum[] | AcademicYearScalarFieldEnum
    having?: AcademicYearScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AcademicYearCountAggregateInputType | true
    _avg?: AcademicYearAvgAggregateInputType
    _sum?: AcademicYearSumAggregateInputType
    _min?: AcademicYearMinAggregateInputType
    _max?: AcademicYearMaxAggregateInputType
  }

  export type AcademicYearGroupByOutputType = {
    id: number
    year: number
    startDate: Date
    endDate: Date
    isCurrent: boolean
    isClosed: boolean
    createdAt: Date
    updatedAt: Date
    _count: AcademicYearCountAggregateOutputType | null
    _avg: AcademicYearAvgAggregateOutputType | null
    _sum: AcademicYearSumAggregateOutputType | null
    _min: AcademicYearMinAggregateOutputType | null
    _max: AcademicYearMaxAggregateOutputType | null
  }

  type GetAcademicYearGroupByPayload<T extends AcademicYearGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AcademicYearGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AcademicYearGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AcademicYearGroupByOutputType[P]>
            : GetScalarType<T[P], AcademicYearGroupByOutputType[P]>
        }
      >
    >


  export type AcademicYearSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    year?: boolean
    startDate?: boolean
    endDate?: boolean
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    terms?: boolean | AcademicYear$termsArgs<ExtArgs>
    _count?: boolean | AcademicYearCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicYear"]>

  export type AcademicYearSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    year?: boolean
    startDate?: boolean
    endDate?: boolean
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["academicYear"]>

  export type AcademicYearSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    year?: boolean
    startDate?: boolean
    endDate?: boolean
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["academicYear"]>

  export type AcademicYearSelectScalar = {
    id?: boolean
    year?: boolean
    startDate?: boolean
    endDate?: boolean
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AcademicYearOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "year" | "startDate" | "endDate" | "isCurrent" | "isClosed" | "createdAt" | "updatedAt", ExtArgs["result"]["academicYear"]>
  export type AcademicYearInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    terms?: boolean | AcademicYear$termsArgs<ExtArgs>
    _count?: boolean | AcademicYearCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AcademicYearIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AcademicYearIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AcademicYearPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AcademicYear"
    objects: {
      terms: Prisma.$AcademicTermPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      year: number
      startDate: Date
      endDate: Date
      isCurrent: boolean
      isClosed: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["academicYear"]>
    composites: {}
  }

  type AcademicYearGetPayload<S extends boolean | null | undefined | AcademicYearDefaultArgs> = $Result.GetResult<Prisma.$AcademicYearPayload, S>

  type AcademicYearCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AcademicYearFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AcademicYearCountAggregateInputType | true
    }

  export interface AcademicYearDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AcademicYear'], meta: { name: 'AcademicYear' } }
    /**
     * Find zero or one AcademicYear that matches the filter.
     * @param {AcademicYearFindUniqueArgs} args - Arguments to find a AcademicYear
     * @example
     * // Get one AcademicYear
     * const academicYear = await prisma.academicYear.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AcademicYearFindUniqueArgs>(args: SelectSubset<T, AcademicYearFindUniqueArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AcademicYear that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AcademicYearFindUniqueOrThrowArgs} args - Arguments to find a AcademicYear
     * @example
     * // Get one AcademicYear
     * const academicYear = await prisma.academicYear.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AcademicYearFindUniqueOrThrowArgs>(args: SelectSubset<T, AcademicYearFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicYear that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearFindFirstArgs} args - Arguments to find a AcademicYear
     * @example
     * // Get one AcademicYear
     * const academicYear = await prisma.academicYear.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AcademicYearFindFirstArgs>(args?: SelectSubset<T, AcademicYearFindFirstArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicYear that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearFindFirstOrThrowArgs} args - Arguments to find a AcademicYear
     * @example
     * // Get one AcademicYear
     * const academicYear = await prisma.academicYear.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AcademicYearFindFirstOrThrowArgs>(args?: SelectSubset<T, AcademicYearFindFirstOrThrowArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AcademicYears that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AcademicYears
     * const academicYears = await prisma.academicYear.findMany()
     * 
     * // Get first 10 AcademicYears
     * const academicYears = await prisma.academicYear.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const academicYearWithIdOnly = await prisma.academicYear.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AcademicYearFindManyArgs>(args?: SelectSubset<T, AcademicYearFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AcademicYear.
     * @param {AcademicYearCreateArgs} args - Arguments to create a AcademicYear.
     * @example
     * // Create one AcademicYear
     * const AcademicYear = await prisma.academicYear.create({
     *   data: {
     *     // ... data to create a AcademicYear
     *   }
     * })
     * 
     */
    create<T extends AcademicYearCreateArgs>(args: SelectSubset<T, AcademicYearCreateArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AcademicYears.
     * @param {AcademicYearCreateManyArgs} args - Arguments to create many AcademicYears.
     * @example
     * // Create many AcademicYears
     * const academicYear = await prisma.academicYear.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AcademicYearCreateManyArgs>(args?: SelectSubset<T, AcademicYearCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AcademicYears and returns the data saved in the database.
     * @param {AcademicYearCreateManyAndReturnArgs} args - Arguments to create many AcademicYears.
     * @example
     * // Create many AcademicYears
     * const academicYear = await prisma.academicYear.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AcademicYears and only return the `id`
     * const academicYearWithIdOnly = await prisma.academicYear.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AcademicYearCreateManyAndReturnArgs>(args?: SelectSubset<T, AcademicYearCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AcademicYear.
     * @param {AcademicYearDeleteArgs} args - Arguments to delete one AcademicYear.
     * @example
     * // Delete one AcademicYear
     * const AcademicYear = await prisma.academicYear.delete({
     *   where: {
     *     // ... filter to delete one AcademicYear
     *   }
     * })
     * 
     */
    delete<T extends AcademicYearDeleteArgs>(args: SelectSubset<T, AcademicYearDeleteArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AcademicYear.
     * @param {AcademicYearUpdateArgs} args - Arguments to update one AcademicYear.
     * @example
     * // Update one AcademicYear
     * const academicYear = await prisma.academicYear.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AcademicYearUpdateArgs>(args: SelectSubset<T, AcademicYearUpdateArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AcademicYears.
     * @param {AcademicYearDeleteManyArgs} args - Arguments to filter AcademicYears to delete.
     * @example
     * // Delete a few AcademicYears
     * const { count } = await prisma.academicYear.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AcademicYearDeleteManyArgs>(args?: SelectSubset<T, AcademicYearDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicYears.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AcademicYears
     * const academicYear = await prisma.academicYear.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AcademicYearUpdateManyArgs>(args: SelectSubset<T, AcademicYearUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicYears and returns the data updated in the database.
     * @param {AcademicYearUpdateManyAndReturnArgs} args - Arguments to update many AcademicYears.
     * @example
     * // Update many AcademicYears
     * const academicYear = await prisma.academicYear.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AcademicYears and only return the `id`
     * const academicYearWithIdOnly = await prisma.academicYear.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AcademicYearUpdateManyAndReturnArgs>(args: SelectSubset<T, AcademicYearUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AcademicYear.
     * @param {AcademicYearUpsertArgs} args - Arguments to update or create a AcademicYear.
     * @example
     * // Update or create a AcademicYear
     * const academicYear = await prisma.academicYear.upsert({
     *   create: {
     *     // ... data to create a AcademicYear
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AcademicYear we want to update
     *   }
     * })
     */
    upsert<T extends AcademicYearUpsertArgs>(args: SelectSubset<T, AcademicYearUpsertArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AcademicYears.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearCountArgs} args - Arguments to filter AcademicYears to count.
     * @example
     * // Count the number of AcademicYears
     * const count = await prisma.academicYear.count({
     *   where: {
     *     // ... the filter for the AcademicYears we want to count
     *   }
     * })
    **/
    count<T extends AcademicYearCountArgs>(
      args?: Subset<T, AcademicYearCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AcademicYearCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AcademicYear.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AcademicYearAggregateArgs>(args: Subset<T, AcademicYearAggregateArgs>): Prisma.PrismaPromise<GetAcademicYearAggregateType<T>>

    /**
     * Group by AcademicYear.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicYearGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AcademicYearGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AcademicYearGroupByArgs['orderBy'] }
        : { orderBy?: AcademicYearGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AcademicYearGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAcademicYearGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AcademicYear model
   */
  readonly fields: AcademicYearFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AcademicYear.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AcademicYearClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    terms<T extends AcademicYear$termsArgs<ExtArgs> = {}>(args?: Subset<T, AcademicYear$termsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AcademicYear model
   */
  interface AcademicYearFieldRefs {
    readonly id: FieldRef<"AcademicYear", 'Int'>
    readonly year: FieldRef<"AcademicYear", 'Int'>
    readonly startDate: FieldRef<"AcademicYear", 'DateTime'>
    readonly endDate: FieldRef<"AcademicYear", 'DateTime'>
    readonly isCurrent: FieldRef<"AcademicYear", 'Boolean'>
    readonly isClosed: FieldRef<"AcademicYear", 'Boolean'>
    readonly createdAt: FieldRef<"AcademicYear", 'DateTime'>
    readonly updatedAt: FieldRef<"AcademicYear", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AcademicYear findUnique
   */
  export type AcademicYearFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter, which AcademicYear to fetch.
     */
    where: AcademicYearWhereUniqueInput
  }

  /**
   * AcademicYear findUniqueOrThrow
   */
  export type AcademicYearFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter, which AcademicYear to fetch.
     */
    where: AcademicYearWhereUniqueInput
  }

  /**
   * AcademicYear findFirst
   */
  export type AcademicYearFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter, which AcademicYear to fetch.
     */
    where?: AcademicYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicYears to fetch.
     */
    orderBy?: AcademicYearOrderByWithRelationInput | AcademicYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicYears.
     */
    cursor?: AcademicYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicYears.
     */
    distinct?: AcademicYearScalarFieldEnum | AcademicYearScalarFieldEnum[]
  }

  /**
   * AcademicYear findFirstOrThrow
   */
  export type AcademicYearFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter, which AcademicYear to fetch.
     */
    where?: AcademicYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicYears to fetch.
     */
    orderBy?: AcademicYearOrderByWithRelationInput | AcademicYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicYears.
     */
    cursor?: AcademicYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicYears.
     */
    distinct?: AcademicYearScalarFieldEnum | AcademicYearScalarFieldEnum[]
  }

  /**
   * AcademicYear findMany
   */
  export type AcademicYearFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter, which AcademicYears to fetch.
     */
    where?: AcademicYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicYears to fetch.
     */
    orderBy?: AcademicYearOrderByWithRelationInput | AcademicYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AcademicYears.
     */
    cursor?: AcademicYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicYears.
     */
    distinct?: AcademicYearScalarFieldEnum | AcademicYearScalarFieldEnum[]
  }

  /**
   * AcademicYear create
   */
  export type AcademicYearCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * The data needed to create a AcademicYear.
     */
    data: XOR<AcademicYearCreateInput, AcademicYearUncheckedCreateInput>
  }

  /**
   * AcademicYear createMany
   */
  export type AcademicYearCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AcademicYears.
     */
    data: AcademicYearCreateManyInput | AcademicYearCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicYear createManyAndReturn
   */
  export type AcademicYearCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * The data used to create many AcademicYears.
     */
    data: AcademicYearCreateManyInput | AcademicYearCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicYear update
   */
  export type AcademicYearUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * The data needed to update a AcademicYear.
     */
    data: XOR<AcademicYearUpdateInput, AcademicYearUncheckedUpdateInput>
    /**
     * Choose, which AcademicYear to update.
     */
    where: AcademicYearWhereUniqueInput
  }

  /**
   * AcademicYear updateMany
   */
  export type AcademicYearUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AcademicYears.
     */
    data: XOR<AcademicYearUpdateManyMutationInput, AcademicYearUncheckedUpdateManyInput>
    /**
     * Filter which AcademicYears to update
     */
    where?: AcademicYearWhereInput
    /**
     * Limit how many AcademicYears to update.
     */
    limit?: number
  }

  /**
   * AcademicYear updateManyAndReturn
   */
  export type AcademicYearUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * The data used to update AcademicYears.
     */
    data: XOR<AcademicYearUpdateManyMutationInput, AcademicYearUncheckedUpdateManyInput>
    /**
     * Filter which AcademicYears to update
     */
    where?: AcademicYearWhereInput
    /**
     * Limit how many AcademicYears to update.
     */
    limit?: number
  }

  /**
   * AcademicYear upsert
   */
  export type AcademicYearUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * The filter to search for the AcademicYear to update in case it exists.
     */
    where: AcademicYearWhereUniqueInput
    /**
     * In case the AcademicYear found by the `where` argument doesn't exist, create a new AcademicYear with this data.
     */
    create: XOR<AcademicYearCreateInput, AcademicYearUncheckedCreateInput>
    /**
     * In case the AcademicYear was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AcademicYearUpdateInput, AcademicYearUncheckedUpdateInput>
  }

  /**
   * AcademicYear delete
   */
  export type AcademicYearDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
    /**
     * Filter which AcademicYear to delete.
     */
    where: AcademicYearWhereUniqueInput
  }

  /**
   * AcademicYear deleteMany
   */
  export type AcademicYearDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicYears to delete
     */
    where?: AcademicYearWhereInput
    /**
     * Limit how many AcademicYears to delete.
     */
    limit?: number
  }

  /**
   * AcademicYear.terms
   */
  export type AcademicYear$termsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    where?: AcademicTermWhereInput
    orderBy?: AcademicTermOrderByWithRelationInput | AcademicTermOrderByWithRelationInput[]
    cursor?: AcademicTermWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AcademicTermScalarFieldEnum | AcademicTermScalarFieldEnum[]
  }

  /**
   * AcademicYear without action
   */
  export type AcademicYearDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicYear
     */
    select?: AcademicYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicYear
     */
    omit?: AcademicYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicYearInclude<ExtArgs> | null
  }


  /**
   * Model AcademicTerm
   */

  export type AggregateAcademicTerm = {
    _count: AcademicTermCountAggregateOutputType | null
    _avg: AcademicTermAvgAggregateOutputType | null
    _sum: AcademicTermSumAggregateOutputType | null
    _min: AcademicTermMinAggregateOutputType | null
    _max: AcademicTermMaxAggregateOutputType | null
  }

  export type AcademicTermAvgAggregateOutputType = {
    id: number | null
    academicYearId: number | null
    termNumber: number | null
  }

  export type AcademicTermSumAggregateOutputType = {
    id: number | null
    academicYearId: number | null
    termNumber: number | null
  }

  export type AcademicTermMinAggregateOutputType = {
    id: number | null
    academicYearId: number | null
    termNumber: number | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AcademicTermMaxAggregateOutputType = {
    id: number | null
    academicYearId: number | null
    termNumber: number | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AcademicTermCountAggregateOutputType = {
    id: number
    academicYearId: number
    termNumber: number
    startDate: number
    endDate: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AcademicTermAvgAggregateInputType = {
    id?: true
    academicYearId?: true
    termNumber?: true
  }

  export type AcademicTermSumAggregateInputType = {
    id?: true
    academicYearId?: true
    termNumber?: true
  }

  export type AcademicTermMinAggregateInputType = {
    id?: true
    academicYearId?: true
    termNumber?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AcademicTermMaxAggregateInputType = {
    id?: true
    academicYearId?: true
    termNumber?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AcademicTermCountAggregateInputType = {
    id?: true
    academicYearId?: true
    termNumber?: true
    startDate?: true
    endDate?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AcademicTermAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicTerm to aggregate.
     */
    where?: AcademicTermWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicTerms to fetch.
     */
    orderBy?: AcademicTermOrderByWithRelationInput | AcademicTermOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AcademicTermWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicTerms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicTerms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AcademicTerms
    **/
    _count?: true | AcademicTermCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AcademicTermAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AcademicTermSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AcademicTermMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AcademicTermMaxAggregateInputType
  }

  export type GetAcademicTermAggregateType<T extends AcademicTermAggregateArgs> = {
        [P in keyof T & keyof AggregateAcademicTerm]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAcademicTerm[P]>
      : GetScalarType<T[P], AggregateAcademicTerm[P]>
  }




  export type AcademicTermGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicTermWhereInput
    orderBy?: AcademicTermOrderByWithAggregationInput | AcademicTermOrderByWithAggregationInput[]
    by: AcademicTermScalarFieldEnum[] | AcademicTermScalarFieldEnum
    having?: AcademicTermScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AcademicTermCountAggregateInputType | true
    _avg?: AcademicTermAvgAggregateInputType
    _sum?: AcademicTermSumAggregateInputType
    _min?: AcademicTermMinAggregateInputType
    _max?: AcademicTermMaxAggregateInputType
  }

  export type AcademicTermGroupByOutputType = {
    id: number
    academicYearId: number
    termNumber: number
    startDate: Date
    endDate: Date
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: AcademicTermCountAggregateOutputType | null
    _avg: AcademicTermAvgAggregateOutputType | null
    _sum: AcademicTermSumAggregateOutputType | null
    _min: AcademicTermMinAggregateOutputType | null
    _max: AcademicTermMaxAggregateOutputType | null
  }

  type GetAcademicTermGroupByPayload<T extends AcademicTermGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AcademicTermGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AcademicTermGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AcademicTermGroupByOutputType[P]>
            : GetScalarType<T[P], AcademicTermGroupByOutputType[P]>
        }
      >
    >


  export type AcademicTermSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    academicYearId?: boolean
    termNumber?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicTerm"]>

  export type AcademicTermSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    academicYearId?: boolean
    termNumber?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicTerm"]>

  export type AcademicTermSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    academicYearId?: boolean
    termNumber?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicTerm"]>

  export type AcademicTermSelectScalar = {
    id?: boolean
    academicYearId?: boolean
    termNumber?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AcademicTermOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "academicYearId" | "termNumber" | "startDate" | "endDate" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["academicTerm"]>
  export type AcademicTermInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }
  export type AcademicTermIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }
  export type AcademicTermIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    academicYear?: boolean | AcademicYearDefaultArgs<ExtArgs>
  }

  export type $AcademicTermPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AcademicTerm"
    objects: {
      academicYear: Prisma.$AcademicYearPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      academicYearId: number
      termNumber: number
      startDate: Date
      endDate: Date
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["academicTerm"]>
    composites: {}
  }

  type AcademicTermGetPayload<S extends boolean | null | undefined | AcademicTermDefaultArgs> = $Result.GetResult<Prisma.$AcademicTermPayload, S>

  type AcademicTermCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AcademicTermFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AcademicTermCountAggregateInputType | true
    }

  export interface AcademicTermDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AcademicTerm'], meta: { name: 'AcademicTerm' } }
    /**
     * Find zero or one AcademicTerm that matches the filter.
     * @param {AcademicTermFindUniqueArgs} args - Arguments to find a AcademicTerm
     * @example
     * // Get one AcademicTerm
     * const academicTerm = await prisma.academicTerm.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AcademicTermFindUniqueArgs>(args: SelectSubset<T, AcademicTermFindUniqueArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AcademicTerm that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AcademicTermFindUniqueOrThrowArgs} args - Arguments to find a AcademicTerm
     * @example
     * // Get one AcademicTerm
     * const academicTerm = await prisma.academicTerm.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AcademicTermFindUniqueOrThrowArgs>(args: SelectSubset<T, AcademicTermFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicTerm that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermFindFirstArgs} args - Arguments to find a AcademicTerm
     * @example
     * // Get one AcademicTerm
     * const academicTerm = await prisma.academicTerm.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AcademicTermFindFirstArgs>(args?: SelectSubset<T, AcademicTermFindFirstArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicTerm that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermFindFirstOrThrowArgs} args - Arguments to find a AcademicTerm
     * @example
     * // Get one AcademicTerm
     * const academicTerm = await prisma.academicTerm.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AcademicTermFindFirstOrThrowArgs>(args?: SelectSubset<T, AcademicTermFindFirstOrThrowArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AcademicTerms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AcademicTerms
     * const academicTerms = await prisma.academicTerm.findMany()
     * 
     * // Get first 10 AcademicTerms
     * const academicTerms = await prisma.academicTerm.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const academicTermWithIdOnly = await prisma.academicTerm.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AcademicTermFindManyArgs>(args?: SelectSubset<T, AcademicTermFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AcademicTerm.
     * @param {AcademicTermCreateArgs} args - Arguments to create a AcademicTerm.
     * @example
     * // Create one AcademicTerm
     * const AcademicTerm = await prisma.academicTerm.create({
     *   data: {
     *     // ... data to create a AcademicTerm
     *   }
     * })
     * 
     */
    create<T extends AcademicTermCreateArgs>(args: SelectSubset<T, AcademicTermCreateArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AcademicTerms.
     * @param {AcademicTermCreateManyArgs} args - Arguments to create many AcademicTerms.
     * @example
     * // Create many AcademicTerms
     * const academicTerm = await prisma.academicTerm.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AcademicTermCreateManyArgs>(args?: SelectSubset<T, AcademicTermCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AcademicTerms and returns the data saved in the database.
     * @param {AcademicTermCreateManyAndReturnArgs} args - Arguments to create many AcademicTerms.
     * @example
     * // Create many AcademicTerms
     * const academicTerm = await prisma.academicTerm.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AcademicTerms and only return the `id`
     * const academicTermWithIdOnly = await prisma.academicTerm.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AcademicTermCreateManyAndReturnArgs>(args?: SelectSubset<T, AcademicTermCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AcademicTerm.
     * @param {AcademicTermDeleteArgs} args - Arguments to delete one AcademicTerm.
     * @example
     * // Delete one AcademicTerm
     * const AcademicTerm = await prisma.academicTerm.delete({
     *   where: {
     *     // ... filter to delete one AcademicTerm
     *   }
     * })
     * 
     */
    delete<T extends AcademicTermDeleteArgs>(args: SelectSubset<T, AcademicTermDeleteArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AcademicTerm.
     * @param {AcademicTermUpdateArgs} args - Arguments to update one AcademicTerm.
     * @example
     * // Update one AcademicTerm
     * const academicTerm = await prisma.academicTerm.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AcademicTermUpdateArgs>(args: SelectSubset<T, AcademicTermUpdateArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AcademicTerms.
     * @param {AcademicTermDeleteManyArgs} args - Arguments to filter AcademicTerms to delete.
     * @example
     * // Delete a few AcademicTerms
     * const { count } = await prisma.academicTerm.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AcademicTermDeleteManyArgs>(args?: SelectSubset<T, AcademicTermDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicTerms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AcademicTerms
     * const academicTerm = await prisma.academicTerm.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AcademicTermUpdateManyArgs>(args: SelectSubset<T, AcademicTermUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicTerms and returns the data updated in the database.
     * @param {AcademicTermUpdateManyAndReturnArgs} args - Arguments to update many AcademicTerms.
     * @example
     * // Update many AcademicTerms
     * const academicTerm = await prisma.academicTerm.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AcademicTerms and only return the `id`
     * const academicTermWithIdOnly = await prisma.academicTerm.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AcademicTermUpdateManyAndReturnArgs>(args: SelectSubset<T, AcademicTermUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AcademicTerm.
     * @param {AcademicTermUpsertArgs} args - Arguments to update or create a AcademicTerm.
     * @example
     * // Update or create a AcademicTerm
     * const academicTerm = await prisma.academicTerm.upsert({
     *   create: {
     *     // ... data to create a AcademicTerm
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AcademicTerm we want to update
     *   }
     * })
     */
    upsert<T extends AcademicTermUpsertArgs>(args: SelectSubset<T, AcademicTermUpsertArgs<ExtArgs>>): Prisma__AcademicTermClient<$Result.GetResult<Prisma.$AcademicTermPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AcademicTerms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermCountArgs} args - Arguments to filter AcademicTerms to count.
     * @example
     * // Count the number of AcademicTerms
     * const count = await prisma.academicTerm.count({
     *   where: {
     *     // ... the filter for the AcademicTerms we want to count
     *   }
     * })
    **/
    count<T extends AcademicTermCountArgs>(
      args?: Subset<T, AcademicTermCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AcademicTermCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AcademicTerm.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AcademicTermAggregateArgs>(args: Subset<T, AcademicTermAggregateArgs>): Prisma.PrismaPromise<GetAcademicTermAggregateType<T>>

    /**
     * Group by AcademicTerm.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicTermGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AcademicTermGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AcademicTermGroupByArgs['orderBy'] }
        : { orderBy?: AcademicTermGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AcademicTermGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAcademicTermGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AcademicTerm model
   */
  readonly fields: AcademicTermFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AcademicTerm.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AcademicTermClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    academicYear<T extends AcademicYearDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AcademicYearDefaultArgs<ExtArgs>>): Prisma__AcademicYearClient<$Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AcademicTerm model
   */
  interface AcademicTermFieldRefs {
    readonly id: FieldRef<"AcademicTerm", 'Int'>
    readonly academicYearId: FieldRef<"AcademicTerm", 'Int'>
    readonly termNumber: FieldRef<"AcademicTerm", 'Int'>
    readonly startDate: FieldRef<"AcademicTerm", 'DateTime'>
    readonly endDate: FieldRef<"AcademicTerm", 'DateTime'>
    readonly isActive: FieldRef<"AcademicTerm", 'Boolean'>
    readonly createdAt: FieldRef<"AcademicTerm", 'DateTime'>
    readonly updatedAt: FieldRef<"AcademicTerm", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AcademicTerm findUnique
   */
  export type AcademicTermFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter, which AcademicTerm to fetch.
     */
    where: AcademicTermWhereUniqueInput
  }

  /**
   * AcademicTerm findUniqueOrThrow
   */
  export type AcademicTermFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter, which AcademicTerm to fetch.
     */
    where: AcademicTermWhereUniqueInput
  }

  /**
   * AcademicTerm findFirst
   */
  export type AcademicTermFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter, which AcademicTerm to fetch.
     */
    where?: AcademicTermWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicTerms to fetch.
     */
    orderBy?: AcademicTermOrderByWithRelationInput | AcademicTermOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicTerms.
     */
    cursor?: AcademicTermWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicTerms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicTerms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicTerms.
     */
    distinct?: AcademicTermScalarFieldEnum | AcademicTermScalarFieldEnum[]
  }

  /**
   * AcademicTerm findFirstOrThrow
   */
  export type AcademicTermFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter, which AcademicTerm to fetch.
     */
    where?: AcademicTermWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicTerms to fetch.
     */
    orderBy?: AcademicTermOrderByWithRelationInput | AcademicTermOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicTerms.
     */
    cursor?: AcademicTermWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicTerms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicTerms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicTerms.
     */
    distinct?: AcademicTermScalarFieldEnum | AcademicTermScalarFieldEnum[]
  }

  /**
   * AcademicTerm findMany
   */
  export type AcademicTermFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter, which AcademicTerms to fetch.
     */
    where?: AcademicTermWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicTerms to fetch.
     */
    orderBy?: AcademicTermOrderByWithRelationInput | AcademicTermOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AcademicTerms.
     */
    cursor?: AcademicTermWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicTerms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicTerms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicTerms.
     */
    distinct?: AcademicTermScalarFieldEnum | AcademicTermScalarFieldEnum[]
  }

  /**
   * AcademicTerm create
   */
  export type AcademicTermCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * The data needed to create a AcademicTerm.
     */
    data: XOR<AcademicTermCreateInput, AcademicTermUncheckedCreateInput>
  }

  /**
   * AcademicTerm createMany
   */
  export type AcademicTermCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AcademicTerms.
     */
    data: AcademicTermCreateManyInput | AcademicTermCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicTerm createManyAndReturn
   */
  export type AcademicTermCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * The data used to create many AcademicTerms.
     */
    data: AcademicTermCreateManyInput | AcademicTermCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AcademicTerm update
   */
  export type AcademicTermUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * The data needed to update a AcademicTerm.
     */
    data: XOR<AcademicTermUpdateInput, AcademicTermUncheckedUpdateInput>
    /**
     * Choose, which AcademicTerm to update.
     */
    where: AcademicTermWhereUniqueInput
  }

  /**
   * AcademicTerm updateMany
   */
  export type AcademicTermUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AcademicTerms.
     */
    data: XOR<AcademicTermUpdateManyMutationInput, AcademicTermUncheckedUpdateManyInput>
    /**
     * Filter which AcademicTerms to update
     */
    where?: AcademicTermWhereInput
    /**
     * Limit how many AcademicTerms to update.
     */
    limit?: number
  }

  /**
   * AcademicTerm updateManyAndReturn
   */
  export type AcademicTermUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * The data used to update AcademicTerms.
     */
    data: XOR<AcademicTermUpdateManyMutationInput, AcademicTermUncheckedUpdateManyInput>
    /**
     * Filter which AcademicTerms to update
     */
    where?: AcademicTermWhereInput
    /**
     * Limit how many AcademicTerms to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AcademicTerm upsert
   */
  export type AcademicTermUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * The filter to search for the AcademicTerm to update in case it exists.
     */
    where: AcademicTermWhereUniqueInput
    /**
     * In case the AcademicTerm found by the `where` argument doesn't exist, create a new AcademicTerm with this data.
     */
    create: XOR<AcademicTermCreateInput, AcademicTermUncheckedCreateInput>
    /**
     * In case the AcademicTerm was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AcademicTermUpdateInput, AcademicTermUncheckedUpdateInput>
  }

  /**
   * AcademicTerm delete
   */
  export type AcademicTermDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
    /**
     * Filter which AcademicTerm to delete.
     */
    where: AcademicTermWhereUniqueInput
  }

  /**
   * AcademicTerm deleteMany
   */
  export type AcademicTermDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicTerms to delete
     */
    where?: AcademicTermWhereInput
    /**
     * Limit how many AcademicTerms to delete.
     */
    limit?: number
  }

  /**
   * AcademicTerm without action
   */
  export type AcademicTermDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicTerm
     */
    select?: AcademicTermSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicTerm
     */
    omit?: AcademicTermOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicTermInclude<ExtArgs> | null
  }


  /**
   * Model AcademicCalendarAudit
   */

  export type AggregateAcademicCalendarAudit = {
    _count: AcademicCalendarAuditCountAggregateOutputType | null
    _avg: AcademicCalendarAuditAvgAggregateOutputType | null
    _sum: AcademicCalendarAuditSumAggregateOutputType | null
    _min: AcademicCalendarAuditMinAggregateOutputType | null
    _max: AcademicCalendarAuditMaxAggregateOutputType | null
  }

  export type AcademicCalendarAuditAvgAggregateOutputType = {
    id: number | null
    actorId: number | null
    entityId: number | null
  }

  export type AcademicCalendarAuditSumAggregateOutputType = {
    id: number | null
    actorId: number | null
    entityId: number | null
  }

  export type AcademicCalendarAuditMinAggregateOutputType = {
    id: number | null
    actorId: number | null
    action: string | null
    entityType: string | null
    entityId: number | null
    createdAt: Date | null
  }

  export type AcademicCalendarAuditMaxAggregateOutputType = {
    id: number | null
    actorId: number | null
    action: string | null
    entityType: string | null
    entityId: number | null
    createdAt: Date | null
  }

  export type AcademicCalendarAuditCountAggregateOutputType = {
    id: number
    actorId: number
    action: number
    entityType: number
    entityId: number
    oldValues: number
    newValues: number
    createdAt: number
    _all: number
  }


  export type AcademicCalendarAuditAvgAggregateInputType = {
    id?: true
    actorId?: true
    entityId?: true
  }

  export type AcademicCalendarAuditSumAggregateInputType = {
    id?: true
    actorId?: true
    entityId?: true
  }

  export type AcademicCalendarAuditMinAggregateInputType = {
    id?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    createdAt?: true
  }

  export type AcademicCalendarAuditMaxAggregateInputType = {
    id?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    createdAt?: true
  }

  export type AcademicCalendarAuditCountAggregateInputType = {
    id?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    oldValues?: true
    newValues?: true
    createdAt?: true
    _all?: true
  }

  export type AcademicCalendarAuditAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicCalendarAudit to aggregate.
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicCalendarAudits to fetch.
     */
    orderBy?: AcademicCalendarAuditOrderByWithRelationInput | AcademicCalendarAuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AcademicCalendarAuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicCalendarAudits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicCalendarAudits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AcademicCalendarAudits
    **/
    _count?: true | AcademicCalendarAuditCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AcademicCalendarAuditAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AcademicCalendarAuditSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AcademicCalendarAuditMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AcademicCalendarAuditMaxAggregateInputType
  }

  export type GetAcademicCalendarAuditAggregateType<T extends AcademicCalendarAuditAggregateArgs> = {
        [P in keyof T & keyof AggregateAcademicCalendarAudit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAcademicCalendarAudit[P]>
      : GetScalarType<T[P], AggregateAcademicCalendarAudit[P]>
  }




  export type AcademicCalendarAuditGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicCalendarAuditWhereInput
    orderBy?: AcademicCalendarAuditOrderByWithAggregationInput | AcademicCalendarAuditOrderByWithAggregationInput[]
    by: AcademicCalendarAuditScalarFieldEnum[] | AcademicCalendarAuditScalarFieldEnum
    having?: AcademicCalendarAuditScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AcademicCalendarAuditCountAggregateInputType | true
    _avg?: AcademicCalendarAuditAvgAggregateInputType
    _sum?: AcademicCalendarAuditSumAggregateInputType
    _min?: AcademicCalendarAuditMinAggregateInputType
    _max?: AcademicCalendarAuditMaxAggregateInputType
  }

  export type AcademicCalendarAuditGroupByOutputType = {
    id: number
    actorId: number
    action: string
    entityType: string
    entityId: number
    oldValues: JsonValue | null
    newValues: JsonValue | null
    createdAt: Date
    _count: AcademicCalendarAuditCountAggregateOutputType | null
    _avg: AcademicCalendarAuditAvgAggregateOutputType | null
    _sum: AcademicCalendarAuditSumAggregateOutputType | null
    _min: AcademicCalendarAuditMinAggregateOutputType | null
    _max: AcademicCalendarAuditMaxAggregateOutputType | null
  }

  type GetAcademicCalendarAuditGroupByPayload<T extends AcademicCalendarAuditGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AcademicCalendarAuditGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AcademicCalendarAuditGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AcademicCalendarAuditGroupByOutputType[P]>
            : GetScalarType<T[P], AcademicCalendarAuditGroupByOutputType[P]>
        }
      >
    >


  export type AcademicCalendarAuditSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    oldValues?: boolean
    newValues?: boolean
    createdAt?: boolean
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicCalendarAudit"]>

  export type AcademicCalendarAuditSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    oldValues?: boolean
    newValues?: boolean
    createdAt?: boolean
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicCalendarAudit"]>

  export type AcademicCalendarAuditSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    oldValues?: boolean
    newValues?: boolean
    createdAt?: boolean
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicCalendarAudit"]>

  export type AcademicCalendarAuditSelectScalar = {
    id?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    oldValues?: boolean
    newValues?: boolean
    createdAt?: boolean
  }

  export type AcademicCalendarAuditOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "actorId" | "action" | "entityType" | "entityId" | "oldValues" | "newValues" | "createdAt", ExtArgs["result"]["academicCalendarAudit"]>
  export type AcademicCalendarAuditInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AcademicCalendarAuditIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AcademicCalendarAuditIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    actor?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AcademicCalendarAuditPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AcademicCalendarAudit"
    objects: {
      actor: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      actorId: number
      action: string
      entityType: string
      entityId: number
      oldValues: Prisma.JsonValue | null
      newValues: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["academicCalendarAudit"]>
    composites: {}
  }

  type AcademicCalendarAuditGetPayload<S extends boolean | null | undefined | AcademicCalendarAuditDefaultArgs> = $Result.GetResult<Prisma.$AcademicCalendarAuditPayload, S>

  type AcademicCalendarAuditCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AcademicCalendarAuditFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AcademicCalendarAuditCountAggregateInputType | true
    }

  export interface AcademicCalendarAuditDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AcademicCalendarAudit'], meta: { name: 'AcademicCalendarAudit' } }
    /**
     * Find zero or one AcademicCalendarAudit that matches the filter.
     * @param {AcademicCalendarAuditFindUniqueArgs} args - Arguments to find a AcademicCalendarAudit
     * @example
     * // Get one AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AcademicCalendarAuditFindUniqueArgs>(args: SelectSubset<T, AcademicCalendarAuditFindUniqueArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AcademicCalendarAudit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AcademicCalendarAuditFindUniqueOrThrowArgs} args - Arguments to find a AcademicCalendarAudit
     * @example
     * // Get one AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AcademicCalendarAuditFindUniqueOrThrowArgs>(args: SelectSubset<T, AcademicCalendarAuditFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicCalendarAudit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditFindFirstArgs} args - Arguments to find a AcademicCalendarAudit
     * @example
     * // Get one AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AcademicCalendarAuditFindFirstArgs>(args?: SelectSubset<T, AcademicCalendarAuditFindFirstArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicCalendarAudit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditFindFirstOrThrowArgs} args - Arguments to find a AcademicCalendarAudit
     * @example
     * // Get one AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AcademicCalendarAuditFindFirstOrThrowArgs>(args?: SelectSubset<T, AcademicCalendarAuditFindFirstOrThrowArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AcademicCalendarAudits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AcademicCalendarAudits
     * const academicCalendarAudits = await prisma.academicCalendarAudit.findMany()
     * 
     * // Get first 10 AcademicCalendarAudits
     * const academicCalendarAudits = await prisma.academicCalendarAudit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const academicCalendarAuditWithIdOnly = await prisma.academicCalendarAudit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AcademicCalendarAuditFindManyArgs>(args?: SelectSubset<T, AcademicCalendarAuditFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AcademicCalendarAudit.
     * @param {AcademicCalendarAuditCreateArgs} args - Arguments to create a AcademicCalendarAudit.
     * @example
     * // Create one AcademicCalendarAudit
     * const AcademicCalendarAudit = await prisma.academicCalendarAudit.create({
     *   data: {
     *     // ... data to create a AcademicCalendarAudit
     *   }
     * })
     * 
     */
    create<T extends AcademicCalendarAuditCreateArgs>(args: SelectSubset<T, AcademicCalendarAuditCreateArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AcademicCalendarAudits.
     * @param {AcademicCalendarAuditCreateManyArgs} args - Arguments to create many AcademicCalendarAudits.
     * @example
     * // Create many AcademicCalendarAudits
     * const academicCalendarAudit = await prisma.academicCalendarAudit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AcademicCalendarAuditCreateManyArgs>(args?: SelectSubset<T, AcademicCalendarAuditCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AcademicCalendarAudits and returns the data saved in the database.
     * @param {AcademicCalendarAuditCreateManyAndReturnArgs} args - Arguments to create many AcademicCalendarAudits.
     * @example
     * // Create many AcademicCalendarAudits
     * const academicCalendarAudit = await prisma.academicCalendarAudit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AcademicCalendarAudits and only return the `id`
     * const academicCalendarAuditWithIdOnly = await prisma.academicCalendarAudit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AcademicCalendarAuditCreateManyAndReturnArgs>(args?: SelectSubset<T, AcademicCalendarAuditCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AcademicCalendarAudit.
     * @param {AcademicCalendarAuditDeleteArgs} args - Arguments to delete one AcademicCalendarAudit.
     * @example
     * // Delete one AcademicCalendarAudit
     * const AcademicCalendarAudit = await prisma.academicCalendarAudit.delete({
     *   where: {
     *     // ... filter to delete one AcademicCalendarAudit
     *   }
     * })
     * 
     */
    delete<T extends AcademicCalendarAuditDeleteArgs>(args: SelectSubset<T, AcademicCalendarAuditDeleteArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AcademicCalendarAudit.
     * @param {AcademicCalendarAuditUpdateArgs} args - Arguments to update one AcademicCalendarAudit.
     * @example
     * // Update one AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AcademicCalendarAuditUpdateArgs>(args: SelectSubset<T, AcademicCalendarAuditUpdateArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AcademicCalendarAudits.
     * @param {AcademicCalendarAuditDeleteManyArgs} args - Arguments to filter AcademicCalendarAudits to delete.
     * @example
     * // Delete a few AcademicCalendarAudits
     * const { count } = await prisma.academicCalendarAudit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AcademicCalendarAuditDeleteManyArgs>(args?: SelectSubset<T, AcademicCalendarAuditDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicCalendarAudits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AcademicCalendarAudits
     * const academicCalendarAudit = await prisma.academicCalendarAudit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AcademicCalendarAuditUpdateManyArgs>(args: SelectSubset<T, AcademicCalendarAuditUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicCalendarAudits and returns the data updated in the database.
     * @param {AcademicCalendarAuditUpdateManyAndReturnArgs} args - Arguments to update many AcademicCalendarAudits.
     * @example
     * // Update many AcademicCalendarAudits
     * const academicCalendarAudit = await prisma.academicCalendarAudit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AcademicCalendarAudits and only return the `id`
     * const academicCalendarAuditWithIdOnly = await prisma.academicCalendarAudit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AcademicCalendarAuditUpdateManyAndReturnArgs>(args: SelectSubset<T, AcademicCalendarAuditUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AcademicCalendarAudit.
     * @param {AcademicCalendarAuditUpsertArgs} args - Arguments to update or create a AcademicCalendarAudit.
     * @example
     * // Update or create a AcademicCalendarAudit
     * const academicCalendarAudit = await prisma.academicCalendarAudit.upsert({
     *   create: {
     *     // ... data to create a AcademicCalendarAudit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AcademicCalendarAudit we want to update
     *   }
     * })
     */
    upsert<T extends AcademicCalendarAuditUpsertArgs>(args: SelectSubset<T, AcademicCalendarAuditUpsertArgs<ExtArgs>>): Prisma__AcademicCalendarAuditClient<$Result.GetResult<Prisma.$AcademicCalendarAuditPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AcademicCalendarAudits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditCountArgs} args - Arguments to filter AcademicCalendarAudits to count.
     * @example
     * // Count the number of AcademicCalendarAudits
     * const count = await prisma.academicCalendarAudit.count({
     *   where: {
     *     // ... the filter for the AcademicCalendarAudits we want to count
     *   }
     * })
    **/
    count<T extends AcademicCalendarAuditCountArgs>(
      args?: Subset<T, AcademicCalendarAuditCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AcademicCalendarAuditCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AcademicCalendarAudit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AcademicCalendarAuditAggregateArgs>(args: Subset<T, AcademicCalendarAuditAggregateArgs>): Prisma.PrismaPromise<GetAcademicCalendarAuditAggregateType<T>>

    /**
     * Group by AcademicCalendarAudit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicCalendarAuditGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AcademicCalendarAuditGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AcademicCalendarAuditGroupByArgs['orderBy'] }
        : { orderBy?: AcademicCalendarAuditGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AcademicCalendarAuditGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAcademicCalendarAuditGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AcademicCalendarAudit model
   */
  readonly fields: AcademicCalendarAuditFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AcademicCalendarAudit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AcademicCalendarAuditClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    actor<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AcademicCalendarAudit model
   */
  interface AcademicCalendarAuditFieldRefs {
    readonly id: FieldRef<"AcademicCalendarAudit", 'Int'>
    readonly actorId: FieldRef<"AcademicCalendarAudit", 'Int'>
    readonly action: FieldRef<"AcademicCalendarAudit", 'String'>
    readonly entityType: FieldRef<"AcademicCalendarAudit", 'String'>
    readonly entityId: FieldRef<"AcademicCalendarAudit", 'Int'>
    readonly oldValues: FieldRef<"AcademicCalendarAudit", 'Json'>
    readonly newValues: FieldRef<"AcademicCalendarAudit", 'Json'>
    readonly createdAt: FieldRef<"AcademicCalendarAudit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AcademicCalendarAudit findUnique
   */
  export type AcademicCalendarAuditFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter, which AcademicCalendarAudit to fetch.
     */
    where: AcademicCalendarAuditWhereUniqueInput
  }

  /**
   * AcademicCalendarAudit findUniqueOrThrow
   */
  export type AcademicCalendarAuditFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter, which AcademicCalendarAudit to fetch.
     */
    where: AcademicCalendarAuditWhereUniqueInput
  }

  /**
   * AcademicCalendarAudit findFirst
   */
  export type AcademicCalendarAuditFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter, which AcademicCalendarAudit to fetch.
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicCalendarAudits to fetch.
     */
    orderBy?: AcademicCalendarAuditOrderByWithRelationInput | AcademicCalendarAuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicCalendarAudits.
     */
    cursor?: AcademicCalendarAuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicCalendarAudits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicCalendarAudits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicCalendarAudits.
     */
    distinct?: AcademicCalendarAuditScalarFieldEnum | AcademicCalendarAuditScalarFieldEnum[]
  }

  /**
   * AcademicCalendarAudit findFirstOrThrow
   */
  export type AcademicCalendarAuditFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter, which AcademicCalendarAudit to fetch.
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicCalendarAudits to fetch.
     */
    orderBy?: AcademicCalendarAuditOrderByWithRelationInput | AcademicCalendarAuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicCalendarAudits.
     */
    cursor?: AcademicCalendarAuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicCalendarAudits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicCalendarAudits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicCalendarAudits.
     */
    distinct?: AcademicCalendarAuditScalarFieldEnum | AcademicCalendarAuditScalarFieldEnum[]
  }

  /**
   * AcademicCalendarAudit findMany
   */
  export type AcademicCalendarAuditFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter, which AcademicCalendarAudits to fetch.
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicCalendarAudits to fetch.
     */
    orderBy?: AcademicCalendarAuditOrderByWithRelationInput | AcademicCalendarAuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AcademicCalendarAudits.
     */
    cursor?: AcademicCalendarAuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicCalendarAudits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicCalendarAudits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicCalendarAudits.
     */
    distinct?: AcademicCalendarAuditScalarFieldEnum | AcademicCalendarAuditScalarFieldEnum[]
  }

  /**
   * AcademicCalendarAudit create
   */
  export type AcademicCalendarAuditCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * The data needed to create a AcademicCalendarAudit.
     */
    data: XOR<AcademicCalendarAuditCreateInput, AcademicCalendarAuditUncheckedCreateInput>
  }

  /**
   * AcademicCalendarAudit createMany
   */
  export type AcademicCalendarAuditCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AcademicCalendarAudits.
     */
    data: AcademicCalendarAuditCreateManyInput | AcademicCalendarAuditCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicCalendarAudit createManyAndReturn
   */
  export type AcademicCalendarAuditCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * The data used to create many AcademicCalendarAudits.
     */
    data: AcademicCalendarAuditCreateManyInput | AcademicCalendarAuditCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AcademicCalendarAudit update
   */
  export type AcademicCalendarAuditUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * The data needed to update a AcademicCalendarAudit.
     */
    data: XOR<AcademicCalendarAuditUpdateInput, AcademicCalendarAuditUncheckedUpdateInput>
    /**
     * Choose, which AcademicCalendarAudit to update.
     */
    where: AcademicCalendarAuditWhereUniqueInput
  }

  /**
   * AcademicCalendarAudit updateMany
   */
  export type AcademicCalendarAuditUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AcademicCalendarAudits.
     */
    data: XOR<AcademicCalendarAuditUpdateManyMutationInput, AcademicCalendarAuditUncheckedUpdateManyInput>
    /**
     * Filter which AcademicCalendarAudits to update
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * Limit how many AcademicCalendarAudits to update.
     */
    limit?: number
  }

  /**
   * AcademicCalendarAudit updateManyAndReturn
   */
  export type AcademicCalendarAuditUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * The data used to update AcademicCalendarAudits.
     */
    data: XOR<AcademicCalendarAuditUpdateManyMutationInput, AcademicCalendarAuditUncheckedUpdateManyInput>
    /**
     * Filter which AcademicCalendarAudits to update
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * Limit how many AcademicCalendarAudits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AcademicCalendarAudit upsert
   */
  export type AcademicCalendarAuditUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * The filter to search for the AcademicCalendarAudit to update in case it exists.
     */
    where: AcademicCalendarAuditWhereUniqueInput
    /**
     * In case the AcademicCalendarAudit found by the `where` argument doesn't exist, create a new AcademicCalendarAudit with this data.
     */
    create: XOR<AcademicCalendarAuditCreateInput, AcademicCalendarAuditUncheckedCreateInput>
    /**
     * In case the AcademicCalendarAudit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AcademicCalendarAuditUpdateInput, AcademicCalendarAuditUncheckedUpdateInput>
  }

  /**
   * AcademicCalendarAudit delete
   */
  export type AcademicCalendarAuditDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
    /**
     * Filter which AcademicCalendarAudit to delete.
     */
    where: AcademicCalendarAuditWhereUniqueInput
  }

  /**
   * AcademicCalendarAudit deleteMany
   */
  export type AcademicCalendarAuditDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicCalendarAudits to delete
     */
    where?: AcademicCalendarAuditWhereInput
    /**
     * Limit how many AcademicCalendarAudits to delete.
     */
    limit?: number
  }

  /**
   * AcademicCalendarAudit without action
   */
  export type AcademicCalendarAuditDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicCalendarAudit
     */
    select?: AcademicCalendarAuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicCalendarAudit
     */
    omit?: AcademicCalendarAuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicCalendarAuditInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    role: 'role'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const StudentScalarFieldEnum: {
    id: 'id',
    firstName: 'firstName',
    lastName: 'lastName',
    class: 'class',
    stream: 'stream',
    guardianId: 'guardianId',
    isArchived: 'isArchived'
  };

  export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum]


  export const TeacherAssignmentScalarFieldEnum: {
    id: 'id',
    teacherId: 'teacherId',
    class: 'class',
    stream: 'stream',
    subject: 'subject',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TeacherAssignmentScalarFieldEnum = (typeof TeacherAssignmentScalarFieldEnum)[keyof typeof TeacherAssignmentScalarFieldEnum]


  export const AssessmentScalarFieldEnum: {
    id: 'id',
    assignmentId: 'assignmentId',
    gradingScaleId: 'gradingScaleId',
    name: 'name',
    term: 'term',
    academicYear: 'academicYear',
    maxScore: 'maxScore',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AssessmentScalarFieldEnum = (typeof AssessmentScalarFieldEnum)[keyof typeof AssessmentScalarFieldEnum]


  export const GradingScaleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type GradingScaleScalarFieldEnum = (typeof GradingScaleScalarFieldEnum)[keyof typeof GradingScaleScalarFieldEnum]


  export const GradeBandScalarFieldEnum: {
    id: 'id',
    gradingScaleId: 'gradingScaleId',
    grade: 'grade',
    minimumPercent: 'minimumPercent',
    maximumPercent: 'maximumPercent',
    remark: 'remark'
  };

  export type GradeBandScalarFieldEnum = (typeof GradeBandScalarFieldEnum)[keyof typeof GradeBandScalarFieldEnum]


  export const MarkScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    assessmentId: 'assessmentId',
    subject: 'subject',
    term: 'term',
    academicYear: 'academicYear',
    score: 'score',
    grade: 'grade'
  };

  export type MarkScalarFieldEnum = (typeof MarkScalarFieldEnum)[keyof typeof MarkScalarFieldEnum]


  export const AttendanceScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    date: 'date',
    status: 'status',
    recordedById: 'recordedById'
  };

  export type AttendanceScalarFieldEnum = (typeof AttendanceScalarFieldEnum)[keyof typeof AttendanceScalarFieldEnum]


  export const FeePaymentScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    assessmentId: 'assessmentId',
    amount: 'amount',
    date: 'date',
    receiptNumber: 'receiptNumber',
    idempotencyKey: 'idempotencyKey'
  };

  export type FeePaymentScalarFieldEnum = (typeof FeePaymentScalarFieldEnum)[keyof typeof FeePaymentScalarFieldEnum]


  export const FeeAssessmentScalarFieldEnum: {
    id: 'id',
    class: 'class',
    term: 'term',
    academicYear: 'academicYear',
    amountDue: 'amountDue'
  };

  export type FeeAssessmentScalarFieldEnum = (typeof FeeAssessmentScalarFieldEnum)[keyof typeof FeeAssessmentScalarFieldEnum]


  export const AcademicYearScalarFieldEnum: {
    id: 'id',
    year: 'year',
    startDate: 'startDate',
    endDate: 'endDate',
    isCurrent: 'isCurrent',
    isClosed: 'isClosed',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AcademicYearScalarFieldEnum = (typeof AcademicYearScalarFieldEnum)[keyof typeof AcademicYearScalarFieldEnum]


  export const AcademicTermScalarFieldEnum: {
    id: 'id',
    academicYearId: 'academicYearId',
    termNumber: 'termNumber',
    startDate: 'startDate',
    endDate: 'endDate',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AcademicTermScalarFieldEnum = (typeof AcademicTermScalarFieldEnum)[keyof typeof AcademicTermScalarFieldEnum]


  export const AcademicCalendarAuditScalarFieldEnum: {
    id: 'id',
    actorId: 'actorId',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    oldValues: 'oldValues',
    newValues: 'newValues',
    createdAt: 'createdAt'
  };

  export type AcademicCalendarAuditScalarFieldEnum = (typeof AcademicCalendarAuditScalarFieldEnum)[keyof typeof AcademicCalendarAuditScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    students?: StudentListRelationFilter
    teacherAssignments?: TeacherAssignmentListRelationFilter
    attendanceRecords?: AttendanceListRelationFilter
    academicCalendarAudits?: AcademicCalendarAuditListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    students?: StudentOrderByRelationAggregateInput
    teacherAssignments?: TeacherAssignmentOrderByRelationAggregateInput
    attendanceRecords?: AttendanceOrderByRelationAggregateInput
    academicCalendarAudits?: AcademicCalendarAuditOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    students?: StudentListRelationFilter
    teacherAssignments?: TeacherAssignmentListRelationFilter
    attendanceRecords?: AttendanceListRelationFilter
    academicCalendarAudits?: AcademicCalendarAuditListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
  }

  export type StudentWhereInput = {
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    id?: IntFilter<"Student"> | number
    firstName?: StringFilter<"Student"> | string
    lastName?: StringFilter<"Student"> | string
    class?: StringFilter<"Student"> | string
    stream?: StringFilter<"Student"> | string
    guardianId?: IntFilter<"Student"> | number
    isArchived?: BoolFilter<"Student"> | boolean
    guardian?: XOR<UserScalarRelationFilter, UserWhereInput>
    marks?: MarkListRelationFilter
    attendance?: AttendanceListRelationFilter
    fees?: FeePaymentListRelationFilter
  }

  export type StudentOrderByWithRelationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    guardianId?: SortOrder
    isArchived?: SortOrder
    guardian?: UserOrderByWithRelationInput
    marks?: MarkOrderByRelationAggregateInput
    attendance?: AttendanceOrderByRelationAggregateInput
    fees?: FeePaymentOrderByRelationAggregateInput
  }

  export type StudentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    firstName?: StringFilter<"Student"> | string
    lastName?: StringFilter<"Student"> | string
    class?: StringFilter<"Student"> | string
    stream?: StringFilter<"Student"> | string
    guardianId?: IntFilter<"Student"> | number
    isArchived?: BoolFilter<"Student"> | boolean
    guardian?: XOR<UserScalarRelationFilter, UserWhereInput>
    marks?: MarkListRelationFilter
    attendance?: AttendanceListRelationFilter
    fees?: FeePaymentListRelationFilter
  }, "id">

  export type StudentOrderByWithAggregationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    guardianId?: SortOrder
    isArchived?: SortOrder
    _count?: StudentCountOrderByAggregateInput
    _avg?: StudentAvgOrderByAggregateInput
    _max?: StudentMaxOrderByAggregateInput
    _min?: StudentMinOrderByAggregateInput
    _sum?: StudentSumOrderByAggregateInput
  }

  export type StudentScalarWhereWithAggregatesInput = {
    AND?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    OR?: StudentScalarWhereWithAggregatesInput[]
    NOT?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Student"> | number
    firstName?: StringWithAggregatesFilter<"Student"> | string
    lastName?: StringWithAggregatesFilter<"Student"> | string
    class?: StringWithAggregatesFilter<"Student"> | string
    stream?: StringWithAggregatesFilter<"Student"> | string
    guardianId?: IntWithAggregatesFilter<"Student"> | number
    isArchived?: BoolWithAggregatesFilter<"Student"> | boolean
  }

  export type TeacherAssignmentWhereInput = {
    AND?: TeacherAssignmentWhereInput | TeacherAssignmentWhereInput[]
    OR?: TeacherAssignmentWhereInput[]
    NOT?: TeacherAssignmentWhereInput | TeacherAssignmentWhereInput[]
    id?: IntFilter<"TeacherAssignment"> | number
    teacherId?: IntFilter<"TeacherAssignment"> | number
    class?: StringFilter<"TeacherAssignment"> | string
    stream?: StringFilter<"TeacherAssignment"> | string
    subject?: StringFilter<"TeacherAssignment"> | string
    createdAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
    updatedAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
    teacher?: XOR<UserScalarRelationFilter, UserWhereInput>
    assessments?: AssessmentListRelationFilter
  }

  export type TeacherAssignmentOrderByWithRelationInput = {
    id?: SortOrder
    teacherId?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    subject?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    teacher?: UserOrderByWithRelationInput
    assessments?: AssessmentOrderByRelationAggregateInput
  }

  export type TeacherAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    teacherId_class_stream_subject?: TeacherAssignmentTeacherIdClassStreamSubjectCompoundUniqueInput
    AND?: TeacherAssignmentWhereInput | TeacherAssignmentWhereInput[]
    OR?: TeacherAssignmentWhereInput[]
    NOT?: TeacherAssignmentWhereInput | TeacherAssignmentWhereInput[]
    teacherId?: IntFilter<"TeacherAssignment"> | number
    class?: StringFilter<"TeacherAssignment"> | string
    stream?: StringFilter<"TeacherAssignment"> | string
    subject?: StringFilter<"TeacherAssignment"> | string
    createdAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
    updatedAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
    teacher?: XOR<UserScalarRelationFilter, UserWhereInput>
    assessments?: AssessmentListRelationFilter
  }, "id" | "teacherId_class_stream_subject">

  export type TeacherAssignmentOrderByWithAggregationInput = {
    id?: SortOrder
    teacherId?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    subject?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TeacherAssignmentCountOrderByAggregateInput
    _avg?: TeacherAssignmentAvgOrderByAggregateInput
    _max?: TeacherAssignmentMaxOrderByAggregateInput
    _min?: TeacherAssignmentMinOrderByAggregateInput
    _sum?: TeacherAssignmentSumOrderByAggregateInput
  }

  export type TeacherAssignmentScalarWhereWithAggregatesInput = {
    AND?: TeacherAssignmentScalarWhereWithAggregatesInput | TeacherAssignmentScalarWhereWithAggregatesInput[]
    OR?: TeacherAssignmentScalarWhereWithAggregatesInput[]
    NOT?: TeacherAssignmentScalarWhereWithAggregatesInput | TeacherAssignmentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TeacherAssignment"> | number
    teacherId?: IntWithAggregatesFilter<"TeacherAssignment"> | number
    class?: StringWithAggregatesFilter<"TeacherAssignment"> | string
    stream?: StringWithAggregatesFilter<"TeacherAssignment"> | string
    subject?: StringWithAggregatesFilter<"TeacherAssignment"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TeacherAssignment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TeacherAssignment"> | Date | string
  }

  export type AssessmentWhereInput = {
    AND?: AssessmentWhereInput | AssessmentWhereInput[]
    OR?: AssessmentWhereInput[]
    NOT?: AssessmentWhereInput | AssessmentWhereInput[]
    id?: IntFilter<"Assessment"> | number
    assignmentId?: IntFilter<"Assessment"> | number
    gradingScaleId?: IntFilter<"Assessment"> | number
    name?: StringFilter<"Assessment"> | string
    term?: StringFilter<"Assessment"> | string
    academicYear?: IntFilter<"Assessment"> | number
    maxScore?: IntFilter<"Assessment"> | number
    createdAt?: DateTimeFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeFilter<"Assessment"> | Date | string
    assignment?: XOR<TeacherAssignmentScalarRelationFilter, TeacherAssignmentWhereInput>
    gradingScale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
    marks?: MarkListRelationFilter
  }

  export type AssessmentOrderByWithRelationInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    name?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    assignment?: TeacherAssignmentOrderByWithRelationInput
    gradingScale?: GradingScaleOrderByWithRelationInput
    marks?: MarkOrderByRelationAggregateInput
  }

  export type AssessmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    assignmentId_name_term_academicYear?: AssessmentAssignmentIdNameTermAcademicYearCompoundUniqueInput
    AND?: AssessmentWhereInput | AssessmentWhereInput[]
    OR?: AssessmentWhereInput[]
    NOT?: AssessmentWhereInput | AssessmentWhereInput[]
    assignmentId?: IntFilter<"Assessment"> | number
    gradingScaleId?: IntFilter<"Assessment"> | number
    name?: StringFilter<"Assessment"> | string
    term?: StringFilter<"Assessment"> | string
    academicYear?: IntFilter<"Assessment"> | number
    maxScore?: IntFilter<"Assessment"> | number
    createdAt?: DateTimeFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeFilter<"Assessment"> | Date | string
    assignment?: XOR<TeacherAssignmentScalarRelationFilter, TeacherAssignmentWhereInput>
    gradingScale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
    marks?: MarkListRelationFilter
  }, "id" | "assignmentId_name_term_academicYear">

  export type AssessmentOrderByWithAggregationInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    name?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AssessmentCountOrderByAggregateInput
    _avg?: AssessmentAvgOrderByAggregateInput
    _max?: AssessmentMaxOrderByAggregateInput
    _min?: AssessmentMinOrderByAggregateInput
    _sum?: AssessmentSumOrderByAggregateInput
  }

  export type AssessmentScalarWhereWithAggregatesInput = {
    AND?: AssessmentScalarWhereWithAggregatesInput | AssessmentScalarWhereWithAggregatesInput[]
    OR?: AssessmentScalarWhereWithAggregatesInput[]
    NOT?: AssessmentScalarWhereWithAggregatesInput | AssessmentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Assessment"> | number
    assignmentId?: IntWithAggregatesFilter<"Assessment"> | number
    gradingScaleId?: IntWithAggregatesFilter<"Assessment"> | number
    name?: StringWithAggregatesFilter<"Assessment"> | string
    term?: StringWithAggregatesFilter<"Assessment"> | string
    academicYear?: IntWithAggregatesFilter<"Assessment"> | number
    maxScore?: IntWithAggregatesFilter<"Assessment"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Assessment"> | Date | string
  }

  export type GradingScaleWhereInput = {
    AND?: GradingScaleWhereInput | GradingScaleWhereInput[]
    OR?: GradingScaleWhereInput[]
    NOT?: GradingScaleWhereInput | GradingScaleWhereInput[]
    id?: IntFilter<"GradingScale"> | number
    name?: StringFilter<"GradingScale"> | string
    description?: StringNullableFilter<"GradingScale"> | string | null
    createdAt?: DateTimeFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeFilter<"GradingScale"> | Date | string
    gradeBands?: GradeBandListRelationFilter
    assessments?: AssessmentListRelationFilter
  }

  export type GradingScaleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    gradeBands?: GradeBandOrderByRelationAggregateInput
    assessments?: AssessmentOrderByRelationAggregateInput
  }

  export type GradingScaleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: GradingScaleWhereInput | GradingScaleWhereInput[]
    OR?: GradingScaleWhereInput[]
    NOT?: GradingScaleWhereInput | GradingScaleWhereInput[]
    description?: StringNullableFilter<"GradingScale"> | string | null
    createdAt?: DateTimeFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeFilter<"GradingScale"> | Date | string
    gradeBands?: GradeBandListRelationFilter
    assessments?: AssessmentListRelationFilter
  }, "id" | "name">

  export type GradingScaleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: GradingScaleCountOrderByAggregateInput
    _avg?: GradingScaleAvgOrderByAggregateInput
    _max?: GradingScaleMaxOrderByAggregateInput
    _min?: GradingScaleMinOrderByAggregateInput
    _sum?: GradingScaleSumOrderByAggregateInput
  }

  export type GradingScaleScalarWhereWithAggregatesInput = {
    AND?: GradingScaleScalarWhereWithAggregatesInput | GradingScaleScalarWhereWithAggregatesInput[]
    OR?: GradingScaleScalarWhereWithAggregatesInput[]
    NOT?: GradingScaleScalarWhereWithAggregatesInput | GradingScaleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"GradingScale"> | number
    name?: StringWithAggregatesFilter<"GradingScale"> | string
    description?: StringNullableWithAggregatesFilter<"GradingScale"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"GradingScale"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"GradingScale"> | Date | string
  }

  export type GradeBandWhereInput = {
    AND?: GradeBandWhereInput | GradeBandWhereInput[]
    OR?: GradeBandWhereInput[]
    NOT?: GradeBandWhereInput | GradeBandWhereInput[]
    id?: IntFilter<"GradeBand"> | number
    gradingScaleId?: IntFilter<"GradeBand"> | number
    grade?: StringFilter<"GradeBand"> | string
    minimumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    remark?: StringFilter<"GradeBand"> | string
    gradingScale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
  }

  export type GradeBandOrderByWithRelationInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    grade?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
    remark?: SortOrder
    gradingScale?: GradingScaleOrderByWithRelationInput
  }

  export type GradeBandWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    gradingScaleId_grade?: GradeBandGradingScaleIdGradeCompoundUniqueInput
    AND?: GradeBandWhereInput | GradeBandWhereInput[]
    OR?: GradeBandWhereInput[]
    NOT?: GradeBandWhereInput | GradeBandWhereInput[]
    gradingScaleId?: IntFilter<"GradeBand"> | number
    grade?: StringFilter<"GradeBand"> | string
    minimumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    remark?: StringFilter<"GradeBand"> | string
    gradingScale?: XOR<GradingScaleScalarRelationFilter, GradingScaleWhereInput>
  }, "id" | "gradingScaleId_grade">

  export type GradeBandOrderByWithAggregationInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    grade?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
    remark?: SortOrder
    _count?: GradeBandCountOrderByAggregateInput
    _avg?: GradeBandAvgOrderByAggregateInput
    _max?: GradeBandMaxOrderByAggregateInput
    _min?: GradeBandMinOrderByAggregateInput
    _sum?: GradeBandSumOrderByAggregateInput
  }

  export type GradeBandScalarWhereWithAggregatesInput = {
    AND?: GradeBandScalarWhereWithAggregatesInput | GradeBandScalarWhereWithAggregatesInput[]
    OR?: GradeBandScalarWhereWithAggregatesInput[]
    NOT?: GradeBandScalarWhereWithAggregatesInput | GradeBandScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"GradeBand"> | number
    gradingScaleId?: IntWithAggregatesFilter<"GradeBand"> | number
    grade?: StringWithAggregatesFilter<"GradeBand"> | string
    minimumPercent?: DecimalWithAggregatesFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalWithAggregatesFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    remark?: StringWithAggregatesFilter<"GradeBand"> | string
  }

  export type MarkWhereInput = {
    AND?: MarkWhereInput | MarkWhereInput[]
    OR?: MarkWhereInput[]
    NOT?: MarkWhereInput | MarkWhereInput[]
    id?: IntFilter<"Mark"> | number
    studentId?: IntFilter<"Mark"> | number
    assessmentId?: IntNullableFilter<"Mark"> | number | null
    subject?: StringFilter<"Mark"> | string
    term?: StringFilter<"Mark"> | string
    academicYear?: IntFilter<"Mark"> | number
    score?: IntFilter<"Mark"> | number
    grade?: StringFilter<"Mark"> | string
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    assessment?: XOR<AssessmentNullableScalarRelationFilter, AssessmentWhereInput> | null
  }

  export type MarkOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrderInput | SortOrder
    subject?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
    grade?: SortOrder
    student?: StudentOrderByWithRelationInput
    assessment?: AssessmentOrderByWithRelationInput
  }

  export type MarkWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    assessmentId_studentId?: MarkAssessmentIdStudentIdCompoundUniqueInput
    AND?: MarkWhereInput | MarkWhereInput[]
    OR?: MarkWhereInput[]
    NOT?: MarkWhereInput | MarkWhereInput[]
    studentId?: IntFilter<"Mark"> | number
    assessmentId?: IntNullableFilter<"Mark"> | number | null
    subject?: StringFilter<"Mark"> | string
    term?: StringFilter<"Mark"> | string
    academicYear?: IntFilter<"Mark"> | number
    score?: IntFilter<"Mark"> | number
    grade?: StringFilter<"Mark"> | string
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    assessment?: XOR<AssessmentNullableScalarRelationFilter, AssessmentWhereInput> | null
  }, "id" | "assessmentId_studentId">

  export type MarkOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrderInput | SortOrder
    subject?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
    grade?: SortOrder
    _count?: MarkCountOrderByAggregateInput
    _avg?: MarkAvgOrderByAggregateInput
    _max?: MarkMaxOrderByAggregateInput
    _min?: MarkMinOrderByAggregateInput
    _sum?: MarkSumOrderByAggregateInput
  }

  export type MarkScalarWhereWithAggregatesInput = {
    AND?: MarkScalarWhereWithAggregatesInput | MarkScalarWhereWithAggregatesInput[]
    OR?: MarkScalarWhereWithAggregatesInput[]
    NOT?: MarkScalarWhereWithAggregatesInput | MarkScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Mark"> | number
    studentId?: IntWithAggregatesFilter<"Mark"> | number
    assessmentId?: IntNullableWithAggregatesFilter<"Mark"> | number | null
    subject?: StringWithAggregatesFilter<"Mark"> | string
    term?: StringWithAggregatesFilter<"Mark"> | string
    academicYear?: IntWithAggregatesFilter<"Mark"> | number
    score?: IntWithAggregatesFilter<"Mark"> | number
    grade?: StringWithAggregatesFilter<"Mark"> | string
  }

  export type AttendanceWhereInput = {
    AND?: AttendanceWhereInput | AttendanceWhereInput[]
    OR?: AttendanceWhereInput[]
    NOT?: AttendanceWhereInput | AttendanceWhereInput[]
    id?: IntFilter<"Attendance"> | number
    studentId?: IntFilter<"Attendance"> | number
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    recordedById?: IntNullableFilter<"Attendance"> | number | null
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    recordedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type AttendanceOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrder
    date?: SortOrder
    status?: SortOrder
    recordedById?: SortOrderInput | SortOrder
    student?: StudentOrderByWithRelationInput
    recordedBy?: UserOrderByWithRelationInput
  }

  export type AttendanceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AttendanceWhereInput | AttendanceWhereInput[]
    OR?: AttendanceWhereInput[]
    NOT?: AttendanceWhereInput | AttendanceWhereInput[]
    studentId?: IntFilter<"Attendance"> | number
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    recordedById?: IntNullableFilter<"Attendance"> | number | null
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    recordedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type AttendanceOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrder
    date?: SortOrder
    status?: SortOrder
    recordedById?: SortOrderInput | SortOrder
    _count?: AttendanceCountOrderByAggregateInput
    _avg?: AttendanceAvgOrderByAggregateInput
    _max?: AttendanceMaxOrderByAggregateInput
    _min?: AttendanceMinOrderByAggregateInput
    _sum?: AttendanceSumOrderByAggregateInput
  }

  export type AttendanceScalarWhereWithAggregatesInput = {
    AND?: AttendanceScalarWhereWithAggregatesInput | AttendanceScalarWhereWithAggregatesInput[]
    OR?: AttendanceScalarWhereWithAggregatesInput[]
    NOT?: AttendanceScalarWhereWithAggregatesInput | AttendanceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Attendance"> | number
    studentId?: IntWithAggregatesFilter<"Attendance"> | number
    date?: DateTimeWithAggregatesFilter<"Attendance"> | Date | string
    status?: StringWithAggregatesFilter<"Attendance"> | string
    recordedById?: IntNullableWithAggregatesFilter<"Attendance"> | number | null
  }

  export type FeePaymentWhereInput = {
    AND?: FeePaymentWhereInput | FeePaymentWhereInput[]
    OR?: FeePaymentWhereInput[]
    NOT?: FeePaymentWhereInput | FeePaymentWhereInput[]
    id?: IntFilter<"FeePayment"> | number
    studentId?: IntFilter<"FeePayment"> | number
    assessmentId?: IntFilter<"FeePayment"> | number
    amount?: DecimalFilter<"FeePayment"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"FeePayment"> | Date | string
    receiptNumber?: StringFilter<"FeePayment"> | string
    idempotencyKey?: StringNullableFilter<"FeePayment"> | string | null
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    assessment?: XOR<FeeAssessmentScalarRelationFilter, FeeAssessmentWhereInput>
  }

  export type FeePaymentOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
    date?: SortOrder
    receiptNumber?: SortOrder
    idempotencyKey?: SortOrderInput | SortOrder
    student?: StudentOrderByWithRelationInput
    assessment?: FeeAssessmentOrderByWithRelationInput
  }

  export type FeePaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    receiptNumber?: string
    idempotencyKey?: string
    AND?: FeePaymentWhereInput | FeePaymentWhereInput[]
    OR?: FeePaymentWhereInput[]
    NOT?: FeePaymentWhereInput | FeePaymentWhereInput[]
    studentId?: IntFilter<"FeePayment"> | number
    assessmentId?: IntFilter<"FeePayment"> | number
    amount?: DecimalFilter<"FeePayment"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"FeePayment"> | Date | string
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    assessment?: XOR<FeeAssessmentScalarRelationFilter, FeeAssessmentWhereInput>
  }, "id" | "receiptNumber" | "idempotencyKey">

  export type FeePaymentOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
    date?: SortOrder
    receiptNumber?: SortOrder
    idempotencyKey?: SortOrderInput | SortOrder
    _count?: FeePaymentCountOrderByAggregateInput
    _avg?: FeePaymentAvgOrderByAggregateInput
    _max?: FeePaymentMaxOrderByAggregateInput
    _min?: FeePaymentMinOrderByAggregateInput
    _sum?: FeePaymentSumOrderByAggregateInput
  }

  export type FeePaymentScalarWhereWithAggregatesInput = {
    AND?: FeePaymentScalarWhereWithAggregatesInput | FeePaymentScalarWhereWithAggregatesInput[]
    OR?: FeePaymentScalarWhereWithAggregatesInput[]
    NOT?: FeePaymentScalarWhereWithAggregatesInput | FeePaymentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FeePayment"> | number
    studentId?: IntWithAggregatesFilter<"FeePayment"> | number
    assessmentId?: IntWithAggregatesFilter<"FeePayment"> | number
    amount?: DecimalWithAggregatesFilter<"FeePayment"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeWithAggregatesFilter<"FeePayment"> | Date | string
    receiptNumber?: StringWithAggregatesFilter<"FeePayment"> | string
    idempotencyKey?: StringNullableWithAggregatesFilter<"FeePayment"> | string | null
  }

  export type FeeAssessmentWhereInput = {
    AND?: FeeAssessmentWhereInput | FeeAssessmentWhereInput[]
    OR?: FeeAssessmentWhereInput[]
    NOT?: FeeAssessmentWhereInput | FeeAssessmentWhereInput[]
    id?: IntFilter<"FeeAssessment"> | number
    class?: StringFilter<"FeeAssessment"> | string
    term?: StringFilter<"FeeAssessment"> | string
    academicYear?: IntFilter<"FeeAssessment"> | number
    amountDue?: DecimalFilter<"FeeAssessment"> | Decimal | DecimalJsLike | number | string
    payments?: FeePaymentListRelationFilter
  }

  export type FeeAssessmentOrderByWithRelationInput = {
    id?: SortOrder
    class?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
    payments?: FeePaymentOrderByRelationAggregateInput
  }

  export type FeeAssessmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    class_term_academicYear?: FeeAssessmentClassTermAcademicYearCompoundUniqueInput
    AND?: FeeAssessmentWhereInput | FeeAssessmentWhereInput[]
    OR?: FeeAssessmentWhereInput[]
    NOT?: FeeAssessmentWhereInput | FeeAssessmentWhereInput[]
    class?: StringFilter<"FeeAssessment"> | string
    term?: StringFilter<"FeeAssessment"> | string
    academicYear?: IntFilter<"FeeAssessment"> | number
    amountDue?: DecimalFilter<"FeeAssessment"> | Decimal | DecimalJsLike | number | string
    payments?: FeePaymentListRelationFilter
  }, "id" | "class_term_academicYear">

  export type FeeAssessmentOrderByWithAggregationInput = {
    id?: SortOrder
    class?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
    _count?: FeeAssessmentCountOrderByAggregateInput
    _avg?: FeeAssessmentAvgOrderByAggregateInput
    _max?: FeeAssessmentMaxOrderByAggregateInput
    _min?: FeeAssessmentMinOrderByAggregateInput
    _sum?: FeeAssessmentSumOrderByAggregateInput
  }

  export type FeeAssessmentScalarWhereWithAggregatesInput = {
    AND?: FeeAssessmentScalarWhereWithAggregatesInput | FeeAssessmentScalarWhereWithAggregatesInput[]
    OR?: FeeAssessmentScalarWhereWithAggregatesInput[]
    NOT?: FeeAssessmentScalarWhereWithAggregatesInput | FeeAssessmentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FeeAssessment"> | number
    class?: StringWithAggregatesFilter<"FeeAssessment"> | string
    term?: StringWithAggregatesFilter<"FeeAssessment"> | string
    academicYear?: IntWithAggregatesFilter<"FeeAssessment"> | number
    amountDue?: DecimalWithAggregatesFilter<"FeeAssessment"> | Decimal | DecimalJsLike | number | string
  }

  export type AcademicYearWhereInput = {
    AND?: AcademicYearWhereInput | AcademicYearWhereInput[]
    OR?: AcademicYearWhereInput[]
    NOT?: AcademicYearWhereInput | AcademicYearWhereInput[]
    id?: IntFilter<"AcademicYear"> | number
    year?: IntFilter<"AcademicYear"> | number
    startDate?: DateTimeFilter<"AcademicYear"> | Date | string
    endDate?: DateTimeFilter<"AcademicYear"> | Date | string
    isCurrent?: BoolFilter<"AcademicYear"> | boolean
    isClosed?: BoolFilter<"AcademicYear"> | boolean
    createdAt?: DateTimeFilter<"AcademicYear"> | Date | string
    updatedAt?: DateTimeFilter<"AcademicYear"> | Date | string
    terms?: AcademicTermListRelationFilter
  }

  export type AcademicYearOrderByWithRelationInput = {
    id?: SortOrder
    year?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isCurrent?: SortOrder
    isClosed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    terms?: AcademicTermOrderByRelationAggregateInput
  }

  export type AcademicYearWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    year?: number
    AND?: AcademicYearWhereInput | AcademicYearWhereInput[]
    OR?: AcademicYearWhereInput[]
    NOT?: AcademicYearWhereInput | AcademicYearWhereInput[]
    startDate?: DateTimeFilter<"AcademicYear"> | Date | string
    endDate?: DateTimeFilter<"AcademicYear"> | Date | string
    isCurrent?: BoolFilter<"AcademicYear"> | boolean
    isClosed?: BoolFilter<"AcademicYear"> | boolean
    createdAt?: DateTimeFilter<"AcademicYear"> | Date | string
    updatedAt?: DateTimeFilter<"AcademicYear"> | Date | string
    terms?: AcademicTermListRelationFilter
  }, "id" | "year">

  export type AcademicYearOrderByWithAggregationInput = {
    id?: SortOrder
    year?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isCurrent?: SortOrder
    isClosed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AcademicYearCountOrderByAggregateInput
    _avg?: AcademicYearAvgOrderByAggregateInput
    _max?: AcademicYearMaxOrderByAggregateInput
    _min?: AcademicYearMinOrderByAggregateInput
    _sum?: AcademicYearSumOrderByAggregateInput
  }

  export type AcademicYearScalarWhereWithAggregatesInput = {
    AND?: AcademicYearScalarWhereWithAggregatesInput | AcademicYearScalarWhereWithAggregatesInput[]
    OR?: AcademicYearScalarWhereWithAggregatesInput[]
    NOT?: AcademicYearScalarWhereWithAggregatesInput | AcademicYearScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AcademicYear"> | number
    year?: IntWithAggregatesFilter<"AcademicYear"> | number
    startDate?: DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string
    isCurrent?: BoolWithAggregatesFilter<"AcademicYear"> | boolean
    isClosed?: BoolWithAggregatesFilter<"AcademicYear"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string
  }

  export type AcademicTermWhereInput = {
    AND?: AcademicTermWhereInput | AcademicTermWhereInput[]
    OR?: AcademicTermWhereInput[]
    NOT?: AcademicTermWhereInput | AcademicTermWhereInput[]
    id?: IntFilter<"AcademicTerm"> | number
    academicYearId?: IntFilter<"AcademicTerm"> | number
    termNumber?: IntFilter<"AcademicTerm"> | number
    startDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    endDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    isActive?: BoolFilter<"AcademicTerm"> | boolean
    createdAt?: DateTimeFilter<"AcademicTerm"> | Date | string
    updatedAt?: DateTimeFilter<"AcademicTerm"> | Date | string
    academicYear?: XOR<AcademicYearScalarRelationFilter, AcademicYearWhereInput>
  }

  export type AcademicTermOrderByWithRelationInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    academicYear?: AcademicYearOrderByWithRelationInput
  }

  export type AcademicTermWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    academicYearId_termNumber?: AcademicTermAcademicYearIdTermNumberCompoundUniqueInput
    AND?: AcademicTermWhereInput | AcademicTermWhereInput[]
    OR?: AcademicTermWhereInput[]
    NOT?: AcademicTermWhereInput | AcademicTermWhereInput[]
    academicYearId?: IntFilter<"AcademicTerm"> | number
    termNumber?: IntFilter<"AcademicTerm"> | number
    startDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    endDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    isActive?: BoolFilter<"AcademicTerm"> | boolean
    createdAt?: DateTimeFilter<"AcademicTerm"> | Date | string
    updatedAt?: DateTimeFilter<"AcademicTerm"> | Date | string
    academicYear?: XOR<AcademicYearScalarRelationFilter, AcademicYearWhereInput>
  }, "id" | "academicYearId_termNumber">

  export type AcademicTermOrderByWithAggregationInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AcademicTermCountOrderByAggregateInput
    _avg?: AcademicTermAvgOrderByAggregateInput
    _max?: AcademicTermMaxOrderByAggregateInput
    _min?: AcademicTermMinOrderByAggregateInput
    _sum?: AcademicTermSumOrderByAggregateInput
  }

  export type AcademicTermScalarWhereWithAggregatesInput = {
    AND?: AcademicTermScalarWhereWithAggregatesInput | AcademicTermScalarWhereWithAggregatesInput[]
    OR?: AcademicTermScalarWhereWithAggregatesInput[]
    NOT?: AcademicTermScalarWhereWithAggregatesInput | AcademicTermScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AcademicTerm"> | number
    academicYearId?: IntWithAggregatesFilter<"AcademicTerm"> | number
    termNumber?: IntWithAggregatesFilter<"AcademicTerm"> | number
    startDate?: DateTimeWithAggregatesFilter<"AcademicTerm"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"AcademicTerm"> | Date | string
    isActive?: BoolWithAggregatesFilter<"AcademicTerm"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"AcademicTerm"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AcademicTerm"> | Date | string
  }

  export type AcademicCalendarAuditWhereInput = {
    AND?: AcademicCalendarAuditWhereInput | AcademicCalendarAuditWhereInput[]
    OR?: AcademicCalendarAuditWhereInput[]
    NOT?: AcademicCalendarAuditWhereInput | AcademicCalendarAuditWhereInput[]
    id?: IntFilter<"AcademicCalendarAudit"> | number
    actorId?: IntFilter<"AcademicCalendarAudit"> | number
    action?: StringFilter<"AcademicCalendarAudit"> | string
    entityType?: StringFilter<"AcademicCalendarAudit"> | string
    entityId?: IntFilter<"AcademicCalendarAudit"> | number
    oldValues?: JsonNullableFilter<"AcademicCalendarAudit">
    newValues?: JsonNullableFilter<"AcademicCalendarAudit">
    createdAt?: DateTimeFilter<"AcademicCalendarAudit"> | Date | string
    actor?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AcademicCalendarAuditOrderByWithRelationInput = {
    id?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    actor?: UserOrderByWithRelationInput
  }

  export type AcademicCalendarAuditWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AcademicCalendarAuditWhereInput | AcademicCalendarAuditWhereInput[]
    OR?: AcademicCalendarAuditWhereInput[]
    NOT?: AcademicCalendarAuditWhereInput | AcademicCalendarAuditWhereInput[]
    actorId?: IntFilter<"AcademicCalendarAudit"> | number
    action?: StringFilter<"AcademicCalendarAudit"> | string
    entityType?: StringFilter<"AcademicCalendarAudit"> | string
    entityId?: IntFilter<"AcademicCalendarAudit"> | number
    oldValues?: JsonNullableFilter<"AcademicCalendarAudit">
    newValues?: JsonNullableFilter<"AcademicCalendarAudit">
    createdAt?: DateTimeFilter<"AcademicCalendarAudit"> | Date | string
    actor?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type AcademicCalendarAuditOrderByWithAggregationInput = {
    id?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AcademicCalendarAuditCountOrderByAggregateInput
    _avg?: AcademicCalendarAuditAvgOrderByAggregateInput
    _max?: AcademicCalendarAuditMaxOrderByAggregateInput
    _min?: AcademicCalendarAuditMinOrderByAggregateInput
    _sum?: AcademicCalendarAuditSumOrderByAggregateInput
  }

  export type AcademicCalendarAuditScalarWhereWithAggregatesInput = {
    AND?: AcademicCalendarAuditScalarWhereWithAggregatesInput | AcademicCalendarAuditScalarWhereWithAggregatesInput[]
    OR?: AcademicCalendarAuditScalarWhereWithAggregatesInput[]
    NOT?: AcademicCalendarAuditScalarWhereWithAggregatesInput | AcademicCalendarAuditScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AcademicCalendarAudit"> | number
    actorId?: IntWithAggregatesFilter<"AcademicCalendarAudit"> | number
    action?: StringWithAggregatesFilter<"AcademicCalendarAudit"> | string
    entityType?: StringWithAggregatesFilter<"AcademicCalendarAudit"> | string
    entityId?: IntWithAggregatesFilter<"AcademicCalendarAudit"> | number
    oldValues?: JsonNullableWithAggregatesFilter<"AcademicCalendarAudit">
    newValues?: JsonNullableWithAggregatesFilter<"AcademicCalendarAudit">
    createdAt?: DateTimeWithAggregatesFilter<"AcademicCalendarAudit"> | Date | string
  }

  export type UserCreateInput = {
    email: string
    password: string
    role: string
    students?: StudentCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    password: string
    role: string
    students?: StudentUncheckedCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentUncheckedCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceUncheckedCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUncheckedUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUncheckedUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedUpdateManyWithoutActorNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    password: string
    role: string
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
  }

  export type StudentCreateInput = {
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    guardian: UserCreateNestedOneWithoutStudentsInput
    marks?: MarkCreateNestedManyWithoutStudentInput
    attendance?: AttendanceCreateNestedManyWithoutStudentInput
    fees?: FeePaymentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived?: boolean
    marks?: MarkUncheckedCreateNestedManyWithoutStudentInput
    attendance?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    fees?: FeePaymentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentUpdateInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    guardian?: UserUpdateOneRequiredWithoutStudentsNestedInput
    marks?: MarkUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    guardianId?: IntFieldUpdateOperationsInput | number
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    marks?: MarkUncheckedUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateManyInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived?: boolean
  }

  export type StudentUpdateManyMutationInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
  }

  export type StudentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    guardianId?: IntFieldUpdateOperationsInput | number
    isArchived?: BoolFieldUpdateOperationsInput | boolean
  }

  export type TeacherAssignmentCreateInput = {
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teacher: UserCreateNestedOneWithoutTeacherAssignmentsInput
    assessments?: AssessmentCreateNestedManyWithoutAssignmentInput
  }

  export type TeacherAssignmentUncheckedCreateInput = {
    id?: number
    teacherId: number
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
    assessments?: AssessmentUncheckedCreateNestedManyWithoutAssignmentInput
  }

  export type TeacherAssignmentUpdateInput = {
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teacher?: UserUpdateOneRequiredWithoutTeacherAssignmentsNestedInput
    assessments?: AssessmentUpdateManyWithoutAssignmentNestedInput
  }

  export type TeacherAssignmentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    teacherId?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessments?: AssessmentUncheckedUpdateManyWithoutAssignmentNestedInput
  }

  export type TeacherAssignmentCreateManyInput = {
    id?: number
    teacherId: number
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeacherAssignmentUpdateManyMutationInput = {
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeacherAssignmentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    teacherId?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentCreateInput = {
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    assignment: TeacherAssignmentCreateNestedOneWithoutAssessmentsInput
    gradingScale: GradingScaleCreateNestedOneWithoutAssessmentsInput
    marks?: MarkCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateInput = {
    id?: number
    assignmentId: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    marks?: MarkUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignment?: TeacherAssignmentUpdateOneRequiredWithoutAssessmentsNestedInput
    gradingScale?: GradingScaleUpdateOneRequiredWithoutAssessmentsNestedInput
    marks?: MarkUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    assignmentId?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    marks?: MarkUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentCreateManyInput = {
    id?: number
    assignmentId: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    assignmentId?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingScaleCreateInput = {
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    gradeBands?: GradeBandCreateNestedManyWithoutGradingScaleInput
    assessments?: AssessmentCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleUncheckedCreateInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    gradeBands?: GradeBandUncheckedCreateNestedManyWithoutGradingScaleInput
    assessments?: AssessmentUncheckedCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    gradeBands?: GradeBandUpdateManyWithoutGradingScaleNestedInput
    assessments?: AssessmentUpdateManyWithoutGradingScaleNestedInput
  }

  export type GradingScaleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    gradeBands?: GradeBandUncheckedUpdateManyWithoutGradingScaleNestedInput
    assessments?: AssessmentUncheckedUpdateManyWithoutGradingScaleNestedInput
  }

  export type GradingScaleCreateManyInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GradingScaleUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingScaleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradeBandCreateInput = {
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
    gradingScale: GradingScaleCreateNestedOneWithoutGradeBandsInput
  }

  export type GradeBandUncheckedCreateInput = {
    id?: number
    gradingScaleId: number
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
  }

  export type GradeBandUpdateInput = {
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
    gradingScale?: GradingScaleUpdateOneRequiredWithoutGradeBandsNestedInput
  }

  export type GradeBandUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type GradeBandCreateManyInput = {
    id?: number
    gradingScaleId: number
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
  }

  export type GradeBandUpdateManyMutationInput = {
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type GradeBandUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type MarkCreateInput = {
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
    student: StudentCreateNestedOneWithoutMarksInput
    assessment?: AssessmentCreateNestedOneWithoutMarksInput
  }

  export type MarkUncheckedCreateInput = {
    id?: number
    studentId: number
    assessmentId?: number | null
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type MarkUpdateInput = {
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    student?: StudentUpdateOneRequiredWithoutMarksNestedInput
    assessment?: AssessmentUpdateOneWithoutMarksNestedInput
  }

  export type MarkUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    assessmentId?: NullableIntFieldUpdateOperationsInput | number | null
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type MarkCreateManyInput = {
    id?: number
    studentId: number
    assessmentId?: number | null
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type MarkUpdateManyMutationInput = {
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type MarkUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    assessmentId?: NullableIntFieldUpdateOperationsInput | number | null
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type AttendanceCreateInput = {
    date: Date | string
    status: string
    student: StudentCreateNestedOneWithoutAttendanceInput
    recordedBy?: UserCreateNestedOneWithoutAttendanceRecordsInput
  }

  export type AttendanceUncheckedCreateInput = {
    id?: number
    studentId: number
    date: Date | string
    status: string
    recordedById?: number | null
  }

  export type AttendanceUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    student?: StudentUpdateOneRequiredWithoutAttendanceNestedInput
    recordedBy?: UserUpdateOneWithoutAttendanceRecordsNestedInput
  }

  export type AttendanceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    recordedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AttendanceCreateManyInput = {
    id?: number
    studentId: number
    date: Date | string
    status: string
    recordedById?: number | null
  }

  export type AttendanceUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AttendanceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    recordedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FeePaymentCreateInput = {
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
    student: StudentCreateNestedOneWithoutFeesInput
    assessment: FeeAssessmentCreateNestedOneWithoutPaymentsInput
  }

  export type FeePaymentUncheckedCreateInput = {
    id?: number
    studentId: number
    assessmentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type FeePaymentUpdateInput = {
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    student?: StudentUpdateOneRequiredWithoutFeesNestedInput
    assessment?: FeeAssessmentUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type FeePaymentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    assessmentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FeePaymentCreateManyInput = {
    id?: number
    studentId: number
    assessmentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type FeePaymentUpdateManyMutationInput = {
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FeePaymentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    assessmentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FeeAssessmentCreateInput = {
    class: string
    term: string
    academicYear: number
    amountDue: Decimal | DecimalJsLike | number | string
    payments?: FeePaymentCreateNestedManyWithoutAssessmentInput
  }

  export type FeeAssessmentUncheckedCreateInput = {
    id?: number
    class: string
    term: string
    academicYear: number
    amountDue: Decimal | DecimalJsLike | number | string
    payments?: FeePaymentUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type FeeAssessmentUpdateInput = {
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    payments?: FeePaymentUpdateManyWithoutAssessmentNestedInput
  }

  export type FeeAssessmentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    payments?: FeePaymentUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type FeeAssessmentCreateManyInput = {
    id?: number
    class: string
    term: string
    academicYear: number
    amountDue: Decimal | DecimalJsLike | number | string
  }

  export type FeeAssessmentUpdateManyMutationInput = {
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type FeeAssessmentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type AcademicYearCreateInput = {
    year: number
    startDate: Date | string
    endDate: Date | string
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    terms?: AcademicTermCreateNestedManyWithoutAcademicYearInput
  }

  export type AcademicYearUncheckedCreateInput = {
    id?: number
    year: number
    startDate: Date | string
    endDate: Date | string
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    terms?: AcademicTermUncheckedCreateNestedManyWithoutAcademicYearInput
  }

  export type AcademicYearUpdateInput = {
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    terms?: AcademicTermUpdateManyWithoutAcademicYearNestedInput
  }

  export type AcademicYearUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    terms?: AcademicTermUncheckedUpdateManyWithoutAcademicYearNestedInput
  }

  export type AcademicYearCreateManyInput = {
    id?: number
    year: number
    startDate: Date | string
    endDate: Date | string
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicYearUpdateManyMutationInput = {
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicYearUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicTermCreateInput = {
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    academicYear: AcademicYearCreateNestedOneWithoutTermsInput
  }

  export type AcademicTermUncheckedCreateInput = {
    id?: number
    academicYearId: number
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicTermUpdateInput = {
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    academicYear?: AcademicYearUpdateOneRequiredWithoutTermsNestedInput
  }

  export type AcademicTermUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    academicYearId?: IntFieldUpdateOperationsInput | number
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicTermCreateManyInput = {
    id?: number
    academicYearId: number
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicTermUpdateManyMutationInput = {
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicTermUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    academicYearId?: IntFieldUpdateOperationsInput | number
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicCalendarAuditCreateInput = {
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    actor: UserCreateNestedOneWithoutAcademicCalendarAuditsInput
  }

  export type AcademicCalendarAuditUncheckedCreateInput = {
    id?: number
    actorId: number
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AcademicCalendarAuditUpdateInput = {
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    actor?: UserUpdateOneRequiredWithoutAcademicCalendarAuditsNestedInput
  }

  export type AcademicCalendarAuditUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    actorId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicCalendarAuditCreateManyInput = {
    id?: number
    actorId: number
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AcademicCalendarAuditUpdateManyMutationInput = {
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicCalendarAuditUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    actorId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StudentListRelationFilter = {
    every?: StudentWhereInput
    some?: StudentWhereInput
    none?: StudentWhereInput
  }

  export type TeacherAssignmentListRelationFilter = {
    every?: TeacherAssignmentWhereInput
    some?: TeacherAssignmentWhereInput
    none?: TeacherAssignmentWhereInput
  }

  export type AttendanceListRelationFilter = {
    every?: AttendanceWhereInput
    some?: AttendanceWhereInput
    none?: AttendanceWhereInput
  }

  export type AcademicCalendarAuditListRelationFilter = {
    every?: AcademicCalendarAuditWhereInput
    some?: AcademicCalendarAuditWhereInput
    none?: AcademicCalendarAuditWhereInput
  }

  export type StudentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeacherAssignmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AttendanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AcademicCalendarAuditOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type MarkListRelationFilter = {
    every?: MarkWhereInput
    some?: MarkWhereInput
    none?: MarkWhereInput
  }

  export type FeePaymentListRelationFilter = {
    every?: FeePaymentWhereInput
    some?: FeePaymentWhereInput
    none?: FeePaymentWhereInput
  }

  export type MarkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FeePaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentCountOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    guardianId?: SortOrder
    isArchived?: SortOrder
  }

  export type StudentAvgOrderByAggregateInput = {
    id?: SortOrder
    guardianId?: SortOrder
  }

  export type StudentMaxOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    guardianId?: SortOrder
    isArchived?: SortOrder
  }

  export type StudentMinOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    guardianId?: SortOrder
    isArchived?: SortOrder
  }

  export type StudentSumOrderByAggregateInput = {
    id?: SortOrder
    guardianId?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type AssessmentListRelationFilter = {
    every?: AssessmentWhereInput
    some?: AssessmentWhereInput
    none?: AssessmentWhereInput
  }

  export type AssessmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeacherAssignmentTeacherIdClassStreamSubjectCompoundUniqueInput = {
    teacherId: number
    class: string
    stream: string
    subject: string
  }

  export type TeacherAssignmentCountOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    subject?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeacherAssignmentAvgOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
  }

  export type TeacherAssignmentMaxOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    subject?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeacherAssignmentMinOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
    class?: SortOrder
    stream?: SortOrder
    subject?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeacherAssignmentSumOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type TeacherAssignmentScalarRelationFilter = {
    is?: TeacherAssignmentWhereInput
    isNot?: TeacherAssignmentWhereInput
  }

  export type GradingScaleScalarRelationFilter = {
    is?: GradingScaleWhereInput
    isNot?: GradingScaleWhereInput
  }

  export type AssessmentAssignmentIdNameTermAcademicYearCompoundUniqueInput = {
    assignmentId: number
    name: string
    term: string
    academicYear: number
  }

  export type AssessmentCountOrderByAggregateInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    name?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentAvgOrderByAggregateInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
  }

  export type AssessmentMaxOrderByAggregateInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    name?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentMinOrderByAggregateInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    name?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentSumOrderByAggregateInput = {
    id?: SortOrder
    assignmentId?: SortOrder
    gradingScaleId?: SortOrder
    academicYear?: SortOrder
    maxScore?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type GradeBandListRelationFilter = {
    every?: GradeBandWhereInput
    some?: GradeBandWhereInput
    none?: GradeBandWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type GradeBandOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GradingScaleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type GradingScaleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GradingScaleSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type GradeBandGradingScaleIdGradeCompoundUniqueInput = {
    gradingScaleId: number
    grade: string
  }

  export type GradeBandCountOrderByAggregateInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    grade?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
    remark?: SortOrder
  }

  export type GradeBandAvgOrderByAggregateInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
  }

  export type GradeBandMaxOrderByAggregateInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    grade?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
    remark?: SortOrder
  }

  export type GradeBandMinOrderByAggregateInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    grade?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
    remark?: SortOrder
  }

  export type GradeBandSumOrderByAggregateInput = {
    id?: SortOrder
    gradingScaleId?: SortOrder
    minimumPercent?: SortOrder
    maximumPercent?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StudentScalarRelationFilter = {
    is?: StudentWhereInput
    isNot?: StudentWhereInput
  }

  export type AssessmentNullableScalarRelationFilter = {
    is?: AssessmentWhereInput | null
    isNot?: AssessmentWhereInput | null
  }

  export type MarkAssessmentIdStudentIdCompoundUniqueInput = {
    assessmentId: number
    studentId: number
  }

  export type MarkCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    subject?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
    grade?: SortOrder
  }

  export type MarkAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
  }

  export type MarkMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    subject?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
    grade?: SortOrder
  }

  export type MarkMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    subject?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
    grade?: SortOrder
  }

  export type MarkSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    academicYear?: SortOrder
    score?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type AttendanceCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    date?: SortOrder
    status?: SortOrder
    recordedById?: SortOrder
  }

  export type AttendanceAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    recordedById?: SortOrder
  }

  export type AttendanceMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    date?: SortOrder
    status?: SortOrder
    recordedById?: SortOrder
  }

  export type AttendanceMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    date?: SortOrder
    status?: SortOrder
    recordedById?: SortOrder
  }

  export type AttendanceSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    recordedById?: SortOrder
  }

  export type FeeAssessmentScalarRelationFilter = {
    is?: FeeAssessmentWhereInput
    isNot?: FeeAssessmentWhereInput
  }

  export type FeePaymentCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
    date?: SortOrder
    receiptNumber?: SortOrder
    idempotencyKey?: SortOrder
  }

  export type FeePaymentAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
  }

  export type FeePaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
    date?: SortOrder
    receiptNumber?: SortOrder
    idempotencyKey?: SortOrder
  }

  export type FeePaymentMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
    date?: SortOrder
    receiptNumber?: SortOrder
    idempotencyKey?: SortOrder
  }

  export type FeePaymentSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    assessmentId?: SortOrder
    amount?: SortOrder
  }

  export type FeeAssessmentClassTermAcademicYearCompoundUniqueInput = {
    class: string
    term: string
    academicYear: number
  }

  export type FeeAssessmentCountOrderByAggregateInput = {
    id?: SortOrder
    class?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
  }

  export type FeeAssessmentAvgOrderByAggregateInput = {
    id?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
  }

  export type FeeAssessmentMaxOrderByAggregateInput = {
    id?: SortOrder
    class?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
  }

  export type FeeAssessmentMinOrderByAggregateInput = {
    id?: SortOrder
    class?: SortOrder
    term?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
  }

  export type FeeAssessmentSumOrderByAggregateInput = {
    id?: SortOrder
    academicYear?: SortOrder
    amountDue?: SortOrder
  }

  export type AcademicTermListRelationFilter = {
    every?: AcademicTermWhereInput
    some?: AcademicTermWhereInput
    none?: AcademicTermWhereInput
  }

  export type AcademicTermOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AcademicYearCountOrderByAggregateInput = {
    id?: SortOrder
    year?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isCurrent?: SortOrder
    isClosed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicYearAvgOrderByAggregateInput = {
    id?: SortOrder
    year?: SortOrder
  }

  export type AcademicYearMaxOrderByAggregateInput = {
    id?: SortOrder
    year?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isCurrent?: SortOrder
    isClosed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicYearMinOrderByAggregateInput = {
    id?: SortOrder
    year?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isCurrent?: SortOrder
    isClosed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicYearSumOrderByAggregateInput = {
    id?: SortOrder
    year?: SortOrder
  }

  export type AcademicYearScalarRelationFilter = {
    is?: AcademicYearWhereInput
    isNot?: AcademicYearWhereInput
  }

  export type AcademicTermAcademicYearIdTermNumberCompoundUniqueInput = {
    academicYearId: number
    termNumber: number
  }

  export type AcademicTermCountOrderByAggregateInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicTermAvgOrderByAggregateInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
  }

  export type AcademicTermMaxOrderByAggregateInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicTermMinOrderByAggregateInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AcademicTermSumOrderByAggregateInput = {
    id?: SortOrder
    academicYearId?: SortOrder
    termNumber?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AcademicCalendarAuditCountOrderByAggregateInput = {
    id?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    createdAt?: SortOrder
  }

  export type AcademicCalendarAuditAvgOrderByAggregateInput = {
    id?: SortOrder
    actorId?: SortOrder
    entityId?: SortOrder
  }

  export type AcademicCalendarAuditMaxOrderByAggregateInput = {
    id?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type AcademicCalendarAuditMinOrderByAggregateInput = {
    id?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type AcademicCalendarAuditSumOrderByAggregateInput = {
    id?: SortOrder
    actorId?: SortOrder
    entityId?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type StudentCreateNestedManyWithoutGuardianInput = {
    create?: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput> | StudentCreateWithoutGuardianInput[] | StudentUncheckedCreateWithoutGuardianInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutGuardianInput | StudentCreateOrConnectWithoutGuardianInput[]
    createMany?: StudentCreateManyGuardianInputEnvelope
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
  }

  export type TeacherAssignmentCreateNestedManyWithoutTeacherInput = {
    create?: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput> | TeacherAssignmentCreateWithoutTeacherInput[] | TeacherAssignmentUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutTeacherInput | TeacherAssignmentCreateOrConnectWithoutTeacherInput[]
    createMany?: TeacherAssignmentCreateManyTeacherInputEnvelope
    connect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
  }

  export type AttendanceCreateNestedManyWithoutRecordedByInput = {
    create?: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput> | AttendanceCreateWithoutRecordedByInput[] | AttendanceUncheckedCreateWithoutRecordedByInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutRecordedByInput | AttendanceCreateOrConnectWithoutRecordedByInput[]
    createMany?: AttendanceCreateManyRecordedByInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type AcademicCalendarAuditCreateNestedManyWithoutActorInput = {
    create?: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput> | AcademicCalendarAuditCreateWithoutActorInput[] | AcademicCalendarAuditUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AcademicCalendarAuditCreateOrConnectWithoutActorInput | AcademicCalendarAuditCreateOrConnectWithoutActorInput[]
    createMany?: AcademicCalendarAuditCreateManyActorInputEnvelope
    connect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
  }

  export type StudentUncheckedCreateNestedManyWithoutGuardianInput = {
    create?: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput> | StudentCreateWithoutGuardianInput[] | StudentUncheckedCreateWithoutGuardianInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutGuardianInput | StudentCreateOrConnectWithoutGuardianInput[]
    createMany?: StudentCreateManyGuardianInputEnvelope
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
  }

  export type TeacherAssignmentUncheckedCreateNestedManyWithoutTeacherInput = {
    create?: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput> | TeacherAssignmentCreateWithoutTeacherInput[] | TeacherAssignmentUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutTeacherInput | TeacherAssignmentCreateOrConnectWithoutTeacherInput[]
    createMany?: TeacherAssignmentCreateManyTeacherInputEnvelope
    connect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
  }

  export type AttendanceUncheckedCreateNestedManyWithoutRecordedByInput = {
    create?: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput> | AttendanceCreateWithoutRecordedByInput[] | AttendanceUncheckedCreateWithoutRecordedByInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutRecordedByInput | AttendanceCreateOrConnectWithoutRecordedByInput[]
    createMany?: AttendanceCreateManyRecordedByInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type AcademicCalendarAuditUncheckedCreateNestedManyWithoutActorInput = {
    create?: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput> | AcademicCalendarAuditCreateWithoutActorInput[] | AcademicCalendarAuditUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AcademicCalendarAuditCreateOrConnectWithoutActorInput | AcademicCalendarAuditCreateOrConnectWithoutActorInput[]
    createMany?: AcademicCalendarAuditCreateManyActorInputEnvelope
    connect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type StudentUpdateManyWithoutGuardianNestedInput = {
    create?: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput> | StudentCreateWithoutGuardianInput[] | StudentUncheckedCreateWithoutGuardianInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutGuardianInput | StudentCreateOrConnectWithoutGuardianInput[]
    upsert?: StudentUpsertWithWhereUniqueWithoutGuardianInput | StudentUpsertWithWhereUniqueWithoutGuardianInput[]
    createMany?: StudentCreateManyGuardianInputEnvelope
    set?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    disconnect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    delete?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    update?: StudentUpdateWithWhereUniqueWithoutGuardianInput | StudentUpdateWithWhereUniqueWithoutGuardianInput[]
    updateMany?: StudentUpdateManyWithWhereWithoutGuardianInput | StudentUpdateManyWithWhereWithoutGuardianInput[]
    deleteMany?: StudentScalarWhereInput | StudentScalarWhereInput[]
  }

  export type TeacherAssignmentUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput> | TeacherAssignmentCreateWithoutTeacherInput[] | TeacherAssignmentUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutTeacherInput | TeacherAssignmentCreateOrConnectWithoutTeacherInput[]
    upsert?: TeacherAssignmentUpsertWithWhereUniqueWithoutTeacherInput | TeacherAssignmentUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: TeacherAssignmentCreateManyTeacherInputEnvelope
    set?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    disconnect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    delete?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    connect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    update?: TeacherAssignmentUpdateWithWhereUniqueWithoutTeacherInput | TeacherAssignmentUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: TeacherAssignmentUpdateManyWithWhereWithoutTeacherInput | TeacherAssignmentUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: TeacherAssignmentScalarWhereInput | TeacherAssignmentScalarWhereInput[]
  }

  export type AttendanceUpdateManyWithoutRecordedByNestedInput = {
    create?: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput> | AttendanceCreateWithoutRecordedByInput[] | AttendanceUncheckedCreateWithoutRecordedByInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutRecordedByInput | AttendanceCreateOrConnectWithoutRecordedByInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutRecordedByInput | AttendanceUpsertWithWhereUniqueWithoutRecordedByInput[]
    createMany?: AttendanceCreateManyRecordedByInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutRecordedByInput | AttendanceUpdateWithWhereUniqueWithoutRecordedByInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutRecordedByInput | AttendanceUpdateManyWithWhereWithoutRecordedByInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type AcademicCalendarAuditUpdateManyWithoutActorNestedInput = {
    create?: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput> | AcademicCalendarAuditCreateWithoutActorInput[] | AcademicCalendarAuditUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AcademicCalendarAuditCreateOrConnectWithoutActorInput | AcademicCalendarAuditCreateOrConnectWithoutActorInput[]
    upsert?: AcademicCalendarAuditUpsertWithWhereUniqueWithoutActorInput | AcademicCalendarAuditUpsertWithWhereUniqueWithoutActorInput[]
    createMany?: AcademicCalendarAuditCreateManyActorInputEnvelope
    set?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    disconnect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    delete?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    connect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    update?: AcademicCalendarAuditUpdateWithWhereUniqueWithoutActorInput | AcademicCalendarAuditUpdateWithWhereUniqueWithoutActorInput[]
    updateMany?: AcademicCalendarAuditUpdateManyWithWhereWithoutActorInput | AcademicCalendarAuditUpdateManyWithWhereWithoutActorInput[]
    deleteMany?: AcademicCalendarAuditScalarWhereInput | AcademicCalendarAuditScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentUncheckedUpdateManyWithoutGuardianNestedInput = {
    create?: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput> | StudentCreateWithoutGuardianInput[] | StudentUncheckedCreateWithoutGuardianInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutGuardianInput | StudentCreateOrConnectWithoutGuardianInput[]
    upsert?: StudentUpsertWithWhereUniqueWithoutGuardianInput | StudentUpsertWithWhereUniqueWithoutGuardianInput[]
    createMany?: StudentCreateManyGuardianInputEnvelope
    set?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    disconnect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    delete?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    update?: StudentUpdateWithWhereUniqueWithoutGuardianInput | StudentUpdateWithWhereUniqueWithoutGuardianInput[]
    updateMany?: StudentUpdateManyWithWhereWithoutGuardianInput | StudentUpdateManyWithWhereWithoutGuardianInput[]
    deleteMany?: StudentScalarWhereInput | StudentScalarWhereInput[]
  }

  export type TeacherAssignmentUncheckedUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput> | TeacherAssignmentCreateWithoutTeacherInput[] | TeacherAssignmentUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutTeacherInput | TeacherAssignmentCreateOrConnectWithoutTeacherInput[]
    upsert?: TeacherAssignmentUpsertWithWhereUniqueWithoutTeacherInput | TeacherAssignmentUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: TeacherAssignmentCreateManyTeacherInputEnvelope
    set?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    disconnect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    delete?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    connect?: TeacherAssignmentWhereUniqueInput | TeacherAssignmentWhereUniqueInput[]
    update?: TeacherAssignmentUpdateWithWhereUniqueWithoutTeacherInput | TeacherAssignmentUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: TeacherAssignmentUpdateManyWithWhereWithoutTeacherInput | TeacherAssignmentUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: TeacherAssignmentScalarWhereInput | TeacherAssignmentScalarWhereInput[]
  }

  export type AttendanceUncheckedUpdateManyWithoutRecordedByNestedInput = {
    create?: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput> | AttendanceCreateWithoutRecordedByInput[] | AttendanceUncheckedCreateWithoutRecordedByInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutRecordedByInput | AttendanceCreateOrConnectWithoutRecordedByInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutRecordedByInput | AttendanceUpsertWithWhereUniqueWithoutRecordedByInput[]
    createMany?: AttendanceCreateManyRecordedByInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutRecordedByInput | AttendanceUpdateWithWhereUniqueWithoutRecordedByInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutRecordedByInput | AttendanceUpdateManyWithWhereWithoutRecordedByInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type AcademicCalendarAuditUncheckedUpdateManyWithoutActorNestedInput = {
    create?: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput> | AcademicCalendarAuditCreateWithoutActorInput[] | AcademicCalendarAuditUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AcademicCalendarAuditCreateOrConnectWithoutActorInput | AcademicCalendarAuditCreateOrConnectWithoutActorInput[]
    upsert?: AcademicCalendarAuditUpsertWithWhereUniqueWithoutActorInput | AcademicCalendarAuditUpsertWithWhereUniqueWithoutActorInput[]
    createMany?: AcademicCalendarAuditCreateManyActorInputEnvelope
    set?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    disconnect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    delete?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    connect?: AcademicCalendarAuditWhereUniqueInput | AcademicCalendarAuditWhereUniqueInput[]
    update?: AcademicCalendarAuditUpdateWithWhereUniqueWithoutActorInput | AcademicCalendarAuditUpdateWithWhereUniqueWithoutActorInput[]
    updateMany?: AcademicCalendarAuditUpdateManyWithWhereWithoutActorInput | AcademicCalendarAuditUpdateManyWithWhereWithoutActorInput[]
    deleteMany?: AcademicCalendarAuditScalarWhereInput | AcademicCalendarAuditScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutStudentsInput = {
    create?: XOR<UserCreateWithoutStudentsInput, UserUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutStudentsInput
    connect?: UserWhereUniqueInput
  }

  export type MarkCreateNestedManyWithoutStudentInput = {
    create?: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput> | MarkCreateWithoutStudentInput[] | MarkUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutStudentInput | MarkCreateOrConnectWithoutStudentInput[]
    createMany?: MarkCreateManyStudentInputEnvelope
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
  }

  export type AttendanceCreateNestedManyWithoutStudentInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type FeePaymentCreateNestedManyWithoutStudentInput = {
    create?: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput> | FeePaymentCreateWithoutStudentInput[] | FeePaymentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutStudentInput | FeePaymentCreateOrConnectWithoutStudentInput[]
    createMany?: FeePaymentCreateManyStudentInputEnvelope
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
  }

  export type MarkUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput> | MarkCreateWithoutStudentInput[] | MarkUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutStudentInput | MarkCreateOrConnectWithoutStudentInput[]
    createMany?: MarkCreateManyStudentInputEnvelope
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
  }

  export type AttendanceUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type FeePaymentUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput> | FeePaymentCreateWithoutStudentInput[] | FeePaymentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutStudentInput | FeePaymentCreateOrConnectWithoutStudentInput[]
    createMany?: FeePaymentCreateManyStudentInputEnvelope
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneRequiredWithoutStudentsNestedInput = {
    create?: XOR<UserCreateWithoutStudentsInput, UserUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutStudentsInput
    upsert?: UserUpsertWithoutStudentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutStudentsInput, UserUpdateWithoutStudentsInput>, UserUncheckedUpdateWithoutStudentsInput>
  }

  export type MarkUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput> | MarkCreateWithoutStudentInput[] | MarkUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutStudentInput | MarkCreateOrConnectWithoutStudentInput[]
    upsert?: MarkUpsertWithWhereUniqueWithoutStudentInput | MarkUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MarkCreateManyStudentInputEnvelope
    set?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    disconnect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    delete?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    update?: MarkUpdateWithWhereUniqueWithoutStudentInput | MarkUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MarkUpdateManyWithWhereWithoutStudentInput | MarkUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MarkScalarWhereInput | MarkScalarWhereInput[]
  }

  export type AttendanceUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutStudentInput | AttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutStudentInput | AttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutStudentInput | AttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type FeePaymentUpdateManyWithoutStudentNestedInput = {
    create?: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput> | FeePaymentCreateWithoutStudentInput[] | FeePaymentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutStudentInput | FeePaymentCreateOrConnectWithoutStudentInput[]
    upsert?: FeePaymentUpsertWithWhereUniqueWithoutStudentInput | FeePaymentUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: FeePaymentCreateManyStudentInputEnvelope
    set?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    disconnect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    delete?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    update?: FeePaymentUpdateWithWhereUniqueWithoutStudentInput | FeePaymentUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: FeePaymentUpdateManyWithWhereWithoutStudentInput | FeePaymentUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
  }

  export type MarkUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput> | MarkCreateWithoutStudentInput[] | MarkUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutStudentInput | MarkCreateOrConnectWithoutStudentInput[]
    upsert?: MarkUpsertWithWhereUniqueWithoutStudentInput | MarkUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MarkCreateManyStudentInputEnvelope
    set?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    disconnect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    delete?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    update?: MarkUpdateWithWhereUniqueWithoutStudentInput | MarkUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MarkUpdateManyWithWhereWithoutStudentInput | MarkUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MarkScalarWhereInput | MarkScalarWhereInput[]
  }

  export type AttendanceUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutStudentInput | AttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutStudentInput | AttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutStudentInput | AttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type FeePaymentUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput> | FeePaymentCreateWithoutStudentInput[] | FeePaymentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutStudentInput | FeePaymentCreateOrConnectWithoutStudentInput[]
    upsert?: FeePaymentUpsertWithWhereUniqueWithoutStudentInput | FeePaymentUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: FeePaymentCreateManyStudentInputEnvelope
    set?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    disconnect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    delete?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    update?: FeePaymentUpdateWithWhereUniqueWithoutStudentInput | FeePaymentUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: FeePaymentUpdateManyWithWhereWithoutStudentInput | FeePaymentUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutTeacherAssignmentsInput = {
    create?: XOR<UserCreateWithoutTeacherAssignmentsInput, UserUncheckedCreateWithoutTeacherAssignmentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeacherAssignmentsInput
    connect?: UserWhereUniqueInput
  }

  export type AssessmentCreateNestedManyWithoutAssignmentInput = {
    create?: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput> | AssessmentCreateWithoutAssignmentInput[] | AssessmentUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutAssignmentInput | AssessmentCreateOrConnectWithoutAssignmentInput[]
    createMany?: AssessmentCreateManyAssignmentInputEnvelope
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
  }

  export type AssessmentUncheckedCreateNestedManyWithoutAssignmentInput = {
    create?: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput> | AssessmentCreateWithoutAssignmentInput[] | AssessmentUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutAssignmentInput | AssessmentCreateOrConnectWithoutAssignmentInput[]
    createMany?: AssessmentCreateManyAssignmentInputEnvelope
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateOneRequiredWithoutTeacherAssignmentsNestedInput = {
    create?: XOR<UserCreateWithoutTeacherAssignmentsInput, UserUncheckedCreateWithoutTeacherAssignmentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeacherAssignmentsInput
    upsert?: UserUpsertWithoutTeacherAssignmentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTeacherAssignmentsInput, UserUpdateWithoutTeacherAssignmentsInput>, UserUncheckedUpdateWithoutTeacherAssignmentsInput>
  }

  export type AssessmentUpdateManyWithoutAssignmentNestedInput = {
    create?: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput> | AssessmentCreateWithoutAssignmentInput[] | AssessmentUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutAssignmentInput | AssessmentCreateOrConnectWithoutAssignmentInput[]
    upsert?: AssessmentUpsertWithWhereUniqueWithoutAssignmentInput | AssessmentUpsertWithWhereUniqueWithoutAssignmentInput[]
    createMany?: AssessmentCreateManyAssignmentInputEnvelope
    set?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    disconnect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    delete?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    update?: AssessmentUpdateWithWhereUniqueWithoutAssignmentInput | AssessmentUpdateWithWhereUniqueWithoutAssignmentInput[]
    updateMany?: AssessmentUpdateManyWithWhereWithoutAssignmentInput | AssessmentUpdateManyWithWhereWithoutAssignmentInput[]
    deleteMany?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
  }

  export type AssessmentUncheckedUpdateManyWithoutAssignmentNestedInput = {
    create?: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput> | AssessmentCreateWithoutAssignmentInput[] | AssessmentUncheckedCreateWithoutAssignmentInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutAssignmentInput | AssessmentCreateOrConnectWithoutAssignmentInput[]
    upsert?: AssessmentUpsertWithWhereUniqueWithoutAssignmentInput | AssessmentUpsertWithWhereUniqueWithoutAssignmentInput[]
    createMany?: AssessmentCreateManyAssignmentInputEnvelope
    set?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    disconnect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    delete?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    update?: AssessmentUpdateWithWhereUniqueWithoutAssignmentInput | AssessmentUpdateWithWhereUniqueWithoutAssignmentInput[]
    updateMany?: AssessmentUpdateManyWithWhereWithoutAssignmentInput | AssessmentUpdateManyWithWhereWithoutAssignmentInput[]
    deleteMany?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
  }

  export type TeacherAssignmentCreateNestedOneWithoutAssessmentsInput = {
    create?: XOR<TeacherAssignmentCreateWithoutAssessmentsInput, TeacherAssignmentUncheckedCreateWithoutAssessmentsInput>
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutAssessmentsInput
    connect?: TeacherAssignmentWhereUniqueInput
  }

  export type GradingScaleCreateNestedOneWithoutAssessmentsInput = {
    create?: XOR<GradingScaleCreateWithoutAssessmentsInput, GradingScaleUncheckedCreateWithoutAssessmentsInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutAssessmentsInput
    connect?: GradingScaleWhereUniqueInput
  }

  export type MarkCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput> | MarkCreateWithoutAssessmentInput[] | MarkUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutAssessmentInput | MarkCreateOrConnectWithoutAssessmentInput[]
    createMany?: MarkCreateManyAssessmentInputEnvelope
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
  }

  export type MarkUncheckedCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput> | MarkCreateWithoutAssessmentInput[] | MarkUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutAssessmentInput | MarkCreateOrConnectWithoutAssessmentInput[]
    createMany?: MarkCreateManyAssessmentInputEnvelope
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
  }

  export type TeacherAssignmentUpdateOneRequiredWithoutAssessmentsNestedInput = {
    create?: XOR<TeacherAssignmentCreateWithoutAssessmentsInput, TeacherAssignmentUncheckedCreateWithoutAssessmentsInput>
    connectOrCreate?: TeacherAssignmentCreateOrConnectWithoutAssessmentsInput
    upsert?: TeacherAssignmentUpsertWithoutAssessmentsInput
    connect?: TeacherAssignmentWhereUniqueInput
    update?: XOR<XOR<TeacherAssignmentUpdateToOneWithWhereWithoutAssessmentsInput, TeacherAssignmentUpdateWithoutAssessmentsInput>, TeacherAssignmentUncheckedUpdateWithoutAssessmentsInput>
  }

  export type GradingScaleUpdateOneRequiredWithoutAssessmentsNestedInput = {
    create?: XOR<GradingScaleCreateWithoutAssessmentsInput, GradingScaleUncheckedCreateWithoutAssessmentsInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutAssessmentsInput
    upsert?: GradingScaleUpsertWithoutAssessmentsInput
    connect?: GradingScaleWhereUniqueInput
    update?: XOR<XOR<GradingScaleUpdateToOneWithWhereWithoutAssessmentsInput, GradingScaleUpdateWithoutAssessmentsInput>, GradingScaleUncheckedUpdateWithoutAssessmentsInput>
  }

  export type MarkUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput> | MarkCreateWithoutAssessmentInput[] | MarkUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutAssessmentInput | MarkCreateOrConnectWithoutAssessmentInput[]
    upsert?: MarkUpsertWithWhereUniqueWithoutAssessmentInput | MarkUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: MarkCreateManyAssessmentInputEnvelope
    set?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    disconnect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    delete?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    update?: MarkUpdateWithWhereUniqueWithoutAssessmentInput | MarkUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: MarkUpdateManyWithWhereWithoutAssessmentInput | MarkUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: MarkScalarWhereInput | MarkScalarWhereInput[]
  }

  export type MarkUncheckedUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput> | MarkCreateWithoutAssessmentInput[] | MarkUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: MarkCreateOrConnectWithoutAssessmentInput | MarkCreateOrConnectWithoutAssessmentInput[]
    upsert?: MarkUpsertWithWhereUniqueWithoutAssessmentInput | MarkUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: MarkCreateManyAssessmentInputEnvelope
    set?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    disconnect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    delete?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    connect?: MarkWhereUniqueInput | MarkWhereUniqueInput[]
    update?: MarkUpdateWithWhereUniqueWithoutAssessmentInput | MarkUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: MarkUpdateManyWithWhereWithoutAssessmentInput | MarkUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: MarkScalarWhereInput | MarkScalarWhereInput[]
  }

  export type GradeBandCreateNestedManyWithoutGradingScaleInput = {
    create?: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput> | GradeBandCreateWithoutGradingScaleInput[] | GradeBandUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: GradeBandCreateOrConnectWithoutGradingScaleInput | GradeBandCreateOrConnectWithoutGradingScaleInput[]
    createMany?: GradeBandCreateManyGradingScaleInputEnvelope
    connect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
  }

  export type AssessmentCreateNestedManyWithoutGradingScaleInput = {
    create?: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput> | AssessmentCreateWithoutGradingScaleInput[] | AssessmentUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutGradingScaleInput | AssessmentCreateOrConnectWithoutGradingScaleInput[]
    createMany?: AssessmentCreateManyGradingScaleInputEnvelope
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
  }

  export type GradeBandUncheckedCreateNestedManyWithoutGradingScaleInput = {
    create?: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput> | GradeBandCreateWithoutGradingScaleInput[] | GradeBandUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: GradeBandCreateOrConnectWithoutGradingScaleInput | GradeBandCreateOrConnectWithoutGradingScaleInput[]
    createMany?: GradeBandCreateManyGradingScaleInputEnvelope
    connect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
  }

  export type AssessmentUncheckedCreateNestedManyWithoutGradingScaleInput = {
    create?: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput> | AssessmentCreateWithoutGradingScaleInput[] | AssessmentUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutGradingScaleInput | AssessmentCreateOrConnectWithoutGradingScaleInput[]
    createMany?: AssessmentCreateManyGradingScaleInputEnvelope
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type GradeBandUpdateManyWithoutGradingScaleNestedInput = {
    create?: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput> | GradeBandCreateWithoutGradingScaleInput[] | GradeBandUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: GradeBandCreateOrConnectWithoutGradingScaleInput | GradeBandCreateOrConnectWithoutGradingScaleInput[]
    upsert?: GradeBandUpsertWithWhereUniqueWithoutGradingScaleInput | GradeBandUpsertWithWhereUniqueWithoutGradingScaleInput[]
    createMany?: GradeBandCreateManyGradingScaleInputEnvelope
    set?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    disconnect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    delete?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    connect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    update?: GradeBandUpdateWithWhereUniqueWithoutGradingScaleInput | GradeBandUpdateWithWhereUniqueWithoutGradingScaleInput[]
    updateMany?: GradeBandUpdateManyWithWhereWithoutGradingScaleInput | GradeBandUpdateManyWithWhereWithoutGradingScaleInput[]
    deleteMany?: GradeBandScalarWhereInput | GradeBandScalarWhereInput[]
  }

  export type AssessmentUpdateManyWithoutGradingScaleNestedInput = {
    create?: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput> | AssessmentCreateWithoutGradingScaleInput[] | AssessmentUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutGradingScaleInput | AssessmentCreateOrConnectWithoutGradingScaleInput[]
    upsert?: AssessmentUpsertWithWhereUniqueWithoutGradingScaleInput | AssessmentUpsertWithWhereUniqueWithoutGradingScaleInput[]
    createMany?: AssessmentCreateManyGradingScaleInputEnvelope
    set?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    disconnect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    delete?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    update?: AssessmentUpdateWithWhereUniqueWithoutGradingScaleInput | AssessmentUpdateWithWhereUniqueWithoutGradingScaleInput[]
    updateMany?: AssessmentUpdateManyWithWhereWithoutGradingScaleInput | AssessmentUpdateManyWithWhereWithoutGradingScaleInput[]
    deleteMany?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
  }

  export type GradeBandUncheckedUpdateManyWithoutGradingScaleNestedInput = {
    create?: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput> | GradeBandCreateWithoutGradingScaleInput[] | GradeBandUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: GradeBandCreateOrConnectWithoutGradingScaleInput | GradeBandCreateOrConnectWithoutGradingScaleInput[]
    upsert?: GradeBandUpsertWithWhereUniqueWithoutGradingScaleInput | GradeBandUpsertWithWhereUniqueWithoutGradingScaleInput[]
    createMany?: GradeBandCreateManyGradingScaleInputEnvelope
    set?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    disconnect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    delete?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    connect?: GradeBandWhereUniqueInput | GradeBandWhereUniqueInput[]
    update?: GradeBandUpdateWithWhereUniqueWithoutGradingScaleInput | GradeBandUpdateWithWhereUniqueWithoutGradingScaleInput[]
    updateMany?: GradeBandUpdateManyWithWhereWithoutGradingScaleInput | GradeBandUpdateManyWithWhereWithoutGradingScaleInput[]
    deleteMany?: GradeBandScalarWhereInput | GradeBandScalarWhereInput[]
  }

  export type AssessmentUncheckedUpdateManyWithoutGradingScaleNestedInput = {
    create?: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput> | AssessmentCreateWithoutGradingScaleInput[] | AssessmentUncheckedCreateWithoutGradingScaleInput[]
    connectOrCreate?: AssessmentCreateOrConnectWithoutGradingScaleInput | AssessmentCreateOrConnectWithoutGradingScaleInput[]
    upsert?: AssessmentUpsertWithWhereUniqueWithoutGradingScaleInput | AssessmentUpsertWithWhereUniqueWithoutGradingScaleInput[]
    createMany?: AssessmentCreateManyGradingScaleInputEnvelope
    set?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    disconnect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    delete?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    connect?: AssessmentWhereUniqueInput | AssessmentWhereUniqueInput[]
    update?: AssessmentUpdateWithWhereUniqueWithoutGradingScaleInput | AssessmentUpdateWithWhereUniqueWithoutGradingScaleInput[]
    updateMany?: AssessmentUpdateManyWithWhereWithoutGradingScaleInput | AssessmentUpdateManyWithWhereWithoutGradingScaleInput[]
    deleteMany?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
  }

  export type GradingScaleCreateNestedOneWithoutGradeBandsInput = {
    create?: XOR<GradingScaleCreateWithoutGradeBandsInput, GradingScaleUncheckedCreateWithoutGradeBandsInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutGradeBandsInput
    connect?: GradingScaleWhereUniqueInput
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type GradingScaleUpdateOneRequiredWithoutGradeBandsNestedInput = {
    create?: XOR<GradingScaleCreateWithoutGradeBandsInput, GradingScaleUncheckedCreateWithoutGradeBandsInput>
    connectOrCreate?: GradingScaleCreateOrConnectWithoutGradeBandsInput
    upsert?: GradingScaleUpsertWithoutGradeBandsInput
    connect?: GradingScaleWhereUniqueInput
    update?: XOR<XOR<GradingScaleUpdateToOneWithWhereWithoutGradeBandsInput, GradingScaleUpdateWithoutGradeBandsInput>, GradingScaleUncheckedUpdateWithoutGradeBandsInput>
  }

  export type StudentCreateNestedOneWithoutMarksInput = {
    create?: XOR<StudentCreateWithoutMarksInput, StudentUncheckedCreateWithoutMarksInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMarksInput
    connect?: StudentWhereUniqueInput
  }

  export type AssessmentCreateNestedOneWithoutMarksInput = {
    create?: XOR<AssessmentCreateWithoutMarksInput, AssessmentUncheckedCreateWithoutMarksInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutMarksInput
    connect?: AssessmentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutMarksNestedInput = {
    create?: XOR<StudentCreateWithoutMarksInput, StudentUncheckedCreateWithoutMarksInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMarksInput
    upsert?: StudentUpsertWithoutMarksInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutMarksInput, StudentUpdateWithoutMarksInput>, StudentUncheckedUpdateWithoutMarksInput>
  }

  export type AssessmentUpdateOneWithoutMarksNestedInput = {
    create?: XOR<AssessmentCreateWithoutMarksInput, AssessmentUncheckedCreateWithoutMarksInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutMarksInput
    upsert?: AssessmentUpsertWithoutMarksInput
    disconnect?: AssessmentWhereInput | boolean
    delete?: AssessmentWhereInput | boolean
    connect?: AssessmentWhereUniqueInput
    update?: XOR<XOR<AssessmentUpdateToOneWithWhereWithoutMarksInput, AssessmentUpdateWithoutMarksInput>, AssessmentUncheckedUpdateWithoutMarksInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentCreateNestedOneWithoutAttendanceInput = {
    create?: XOR<StudentCreateWithoutAttendanceInput, StudentUncheckedCreateWithoutAttendanceInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendanceInput
    connect?: StudentWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAttendanceRecordsInput = {
    create?: XOR<UserCreateWithoutAttendanceRecordsInput, UserUncheckedCreateWithoutAttendanceRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAttendanceRecordsInput
    connect?: UserWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutAttendanceNestedInput = {
    create?: XOR<StudentCreateWithoutAttendanceInput, StudentUncheckedCreateWithoutAttendanceInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendanceInput
    upsert?: StudentUpsertWithoutAttendanceInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutAttendanceInput, StudentUpdateWithoutAttendanceInput>, StudentUncheckedUpdateWithoutAttendanceInput>
  }

  export type UserUpdateOneWithoutAttendanceRecordsNestedInput = {
    create?: XOR<UserCreateWithoutAttendanceRecordsInput, UserUncheckedCreateWithoutAttendanceRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAttendanceRecordsInput
    upsert?: UserUpsertWithoutAttendanceRecordsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAttendanceRecordsInput, UserUpdateWithoutAttendanceRecordsInput>, UserUncheckedUpdateWithoutAttendanceRecordsInput>
  }

  export type StudentCreateNestedOneWithoutFeesInput = {
    create?: XOR<StudentCreateWithoutFeesInput, StudentUncheckedCreateWithoutFeesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutFeesInput
    connect?: StudentWhereUniqueInput
  }

  export type FeeAssessmentCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<FeeAssessmentCreateWithoutPaymentsInput, FeeAssessmentUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: FeeAssessmentCreateOrConnectWithoutPaymentsInput
    connect?: FeeAssessmentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutFeesNestedInput = {
    create?: XOR<StudentCreateWithoutFeesInput, StudentUncheckedCreateWithoutFeesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutFeesInput
    upsert?: StudentUpsertWithoutFeesInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutFeesInput, StudentUpdateWithoutFeesInput>, StudentUncheckedUpdateWithoutFeesInput>
  }

  export type FeeAssessmentUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<FeeAssessmentCreateWithoutPaymentsInput, FeeAssessmentUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: FeeAssessmentCreateOrConnectWithoutPaymentsInput
    upsert?: FeeAssessmentUpsertWithoutPaymentsInput
    connect?: FeeAssessmentWhereUniqueInput
    update?: XOR<XOR<FeeAssessmentUpdateToOneWithWhereWithoutPaymentsInput, FeeAssessmentUpdateWithoutPaymentsInput>, FeeAssessmentUncheckedUpdateWithoutPaymentsInput>
  }

  export type FeePaymentCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput> | FeePaymentCreateWithoutAssessmentInput[] | FeePaymentUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutAssessmentInput | FeePaymentCreateOrConnectWithoutAssessmentInput[]
    createMany?: FeePaymentCreateManyAssessmentInputEnvelope
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
  }

  export type FeePaymentUncheckedCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput> | FeePaymentCreateWithoutAssessmentInput[] | FeePaymentUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutAssessmentInput | FeePaymentCreateOrConnectWithoutAssessmentInput[]
    createMany?: FeePaymentCreateManyAssessmentInputEnvelope
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
  }

  export type FeePaymentUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput> | FeePaymentCreateWithoutAssessmentInput[] | FeePaymentUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutAssessmentInput | FeePaymentCreateOrConnectWithoutAssessmentInput[]
    upsert?: FeePaymentUpsertWithWhereUniqueWithoutAssessmentInput | FeePaymentUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: FeePaymentCreateManyAssessmentInputEnvelope
    set?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    disconnect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    delete?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    update?: FeePaymentUpdateWithWhereUniqueWithoutAssessmentInput | FeePaymentUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: FeePaymentUpdateManyWithWhereWithoutAssessmentInput | FeePaymentUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
  }

  export type FeePaymentUncheckedUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput> | FeePaymentCreateWithoutAssessmentInput[] | FeePaymentUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: FeePaymentCreateOrConnectWithoutAssessmentInput | FeePaymentCreateOrConnectWithoutAssessmentInput[]
    upsert?: FeePaymentUpsertWithWhereUniqueWithoutAssessmentInput | FeePaymentUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: FeePaymentCreateManyAssessmentInputEnvelope
    set?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    disconnect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    delete?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    connect?: FeePaymentWhereUniqueInput | FeePaymentWhereUniqueInput[]
    update?: FeePaymentUpdateWithWhereUniqueWithoutAssessmentInput | FeePaymentUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: FeePaymentUpdateManyWithWhereWithoutAssessmentInput | FeePaymentUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
  }

  export type AcademicTermCreateNestedManyWithoutAcademicYearInput = {
    create?: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput> | AcademicTermCreateWithoutAcademicYearInput[] | AcademicTermUncheckedCreateWithoutAcademicYearInput[]
    connectOrCreate?: AcademicTermCreateOrConnectWithoutAcademicYearInput | AcademicTermCreateOrConnectWithoutAcademicYearInput[]
    createMany?: AcademicTermCreateManyAcademicYearInputEnvelope
    connect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
  }

  export type AcademicTermUncheckedCreateNestedManyWithoutAcademicYearInput = {
    create?: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput> | AcademicTermCreateWithoutAcademicYearInput[] | AcademicTermUncheckedCreateWithoutAcademicYearInput[]
    connectOrCreate?: AcademicTermCreateOrConnectWithoutAcademicYearInput | AcademicTermCreateOrConnectWithoutAcademicYearInput[]
    createMany?: AcademicTermCreateManyAcademicYearInputEnvelope
    connect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
  }

  export type AcademicTermUpdateManyWithoutAcademicYearNestedInput = {
    create?: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput> | AcademicTermCreateWithoutAcademicYearInput[] | AcademicTermUncheckedCreateWithoutAcademicYearInput[]
    connectOrCreate?: AcademicTermCreateOrConnectWithoutAcademicYearInput | AcademicTermCreateOrConnectWithoutAcademicYearInput[]
    upsert?: AcademicTermUpsertWithWhereUniqueWithoutAcademicYearInput | AcademicTermUpsertWithWhereUniqueWithoutAcademicYearInput[]
    createMany?: AcademicTermCreateManyAcademicYearInputEnvelope
    set?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    disconnect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    delete?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    connect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    update?: AcademicTermUpdateWithWhereUniqueWithoutAcademicYearInput | AcademicTermUpdateWithWhereUniqueWithoutAcademicYearInput[]
    updateMany?: AcademicTermUpdateManyWithWhereWithoutAcademicYearInput | AcademicTermUpdateManyWithWhereWithoutAcademicYearInput[]
    deleteMany?: AcademicTermScalarWhereInput | AcademicTermScalarWhereInput[]
  }

  export type AcademicTermUncheckedUpdateManyWithoutAcademicYearNestedInput = {
    create?: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput> | AcademicTermCreateWithoutAcademicYearInput[] | AcademicTermUncheckedCreateWithoutAcademicYearInput[]
    connectOrCreate?: AcademicTermCreateOrConnectWithoutAcademicYearInput | AcademicTermCreateOrConnectWithoutAcademicYearInput[]
    upsert?: AcademicTermUpsertWithWhereUniqueWithoutAcademicYearInput | AcademicTermUpsertWithWhereUniqueWithoutAcademicYearInput[]
    createMany?: AcademicTermCreateManyAcademicYearInputEnvelope
    set?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    disconnect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    delete?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    connect?: AcademicTermWhereUniqueInput | AcademicTermWhereUniqueInput[]
    update?: AcademicTermUpdateWithWhereUniqueWithoutAcademicYearInput | AcademicTermUpdateWithWhereUniqueWithoutAcademicYearInput[]
    updateMany?: AcademicTermUpdateManyWithWhereWithoutAcademicYearInput | AcademicTermUpdateManyWithWhereWithoutAcademicYearInput[]
    deleteMany?: AcademicTermScalarWhereInput | AcademicTermScalarWhereInput[]
  }

  export type AcademicYearCreateNestedOneWithoutTermsInput = {
    create?: XOR<AcademicYearCreateWithoutTermsInput, AcademicYearUncheckedCreateWithoutTermsInput>
    connectOrCreate?: AcademicYearCreateOrConnectWithoutTermsInput
    connect?: AcademicYearWhereUniqueInput
  }

  export type AcademicYearUpdateOneRequiredWithoutTermsNestedInput = {
    create?: XOR<AcademicYearCreateWithoutTermsInput, AcademicYearUncheckedCreateWithoutTermsInput>
    connectOrCreate?: AcademicYearCreateOrConnectWithoutTermsInput
    upsert?: AcademicYearUpsertWithoutTermsInput
    connect?: AcademicYearWhereUniqueInput
    update?: XOR<XOR<AcademicYearUpdateToOneWithWhereWithoutTermsInput, AcademicYearUpdateWithoutTermsInput>, AcademicYearUncheckedUpdateWithoutTermsInput>
  }

  export type UserCreateNestedOneWithoutAcademicCalendarAuditsInput = {
    create?: XOR<UserCreateWithoutAcademicCalendarAuditsInput, UserUncheckedCreateWithoutAcademicCalendarAuditsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAcademicCalendarAuditsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutAcademicCalendarAuditsNestedInput = {
    create?: XOR<UserCreateWithoutAcademicCalendarAuditsInput, UserUncheckedCreateWithoutAcademicCalendarAuditsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAcademicCalendarAuditsInput
    upsert?: UserUpsertWithoutAcademicCalendarAuditsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAcademicCalendarAuditsInput, UserUpdateWithoutAcademicCalendarAuditsInput>, UserUncheckedUpdateWithoutAcademicCalendarAuditsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type StudentCreateWithoutGuardianInput = {
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    marks?: MarkCreateNestedManyWithoutStudentInput
    attendance?: AttendanceCreateNestedManyWithoutStudentInput
    fees?: FeePaymentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutGuardianInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    marks?: MarkUncheckedCreateNestedManyWithoutStudentInput
    attendance?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    fees?: FeePaymentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutGuardianInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput>
  }

  export type StudentCreateManyGuardianInputEnvelope = {
    data: StudentCreateManyGuardianInput | StudentCreateManyGuardianInput[]
    skipDuplicates?: boolean
  }

  export type TeacherAssignmentCreateWithoutTeacherInput = {
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
    assessments?: AssessmentCreateNestedManyWithoutAssignmentInput
  }

  export type TeacherAssignmentUncheckedCreateWithoutTeacherInput = {
    id?: number
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
    assessments?: AssessmentUncheckedCreateNestedManyWithoutAssignmentInput
  }

  export type TeacherAssignmentCreateOrConnectWithoutTeacherInput = {
    where: TeacherAssignmentWhereUniqueInput
    create: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput>
  }

  export type TeacherAssignmentCreateManyTeacherInputEnvelope = {
    data: TeacherAssignmentCreateManyTeacherInput | TeacherAssignmentCreateManyTeacherInput[]
    skipDuplicates?: boolean
  }

  export type AttendanceCreateWithoutRecordedByInput = {
    date: Date | string
    status: string
    student: StudentCreateNestedOneWithoutAttendanceInput
  }

  export type AttendanceUncheckedCreateWithoutRecordedByInput = {
    id?: number
    studentId: number
    date: Date | string
    status: string
  }

  export type AttendanceCreateOrConnectWithoutRecordedByInput = {
    where: AttendanceWhereUniqueInput
    create: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput>
  }

  export type AttendanceCreateManyRecordedByInputEnvelope = {
    data: AttendanceCreateManyRecordedByInput | AttendanceCreateManyRecordedByInput[]
    skipDuplicates?: boolean
  }

  export type AcademicCalendarAuditCreateWithoutActorInput = {
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AcademicCalendarAuditUncheckedCreateWithoutActorInput = {
    id?: number
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AcademicCalendarAuditCreateOrConnectWithoutActorInput = {
    where: AcademicCalendarAuditWhereUniqueInput
    create: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput>
  }

  export type AcademicCalendarAuditCreateManyActorInputEnvelope = {
    data: AcademicCalendarAuditCreateManyActorInput | AcademicCalendarAuditCreateManyActorInput[]
    skipDuplicates?: boolean
  }

  export type StudentUpsertWithWhereUniqueWithoutGuardianInput = {
    where: StudentWhereUniqueInput
    update: XOR<StudentUpdateWithoutGuardianInput, StudentUncheckedUpdateWithoutGuardianInput>
    create: XOR<StudentCreateWithoutGuardianInput, StudentUncheckedCreateWithoutGuardianInput>
  }

  export type StudentUpdateWithWhereUniqueWithoutGuardianInput = {
    where: StudentWhereUniqueInput
    data: XOR<StudentUpdateWithoutGuardianInput, StudentUncheckedUpdateWithoutGuardianInput>
  }

  export type StudentUpdateManyWithWhereWithoutGuardianInput = {
    where: StudentScalarWhereInput
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyWithoutGuardianInput>
  }

  export type StudentScalarWhereInput = {
    AND?: StudentScalarWhereInput | StudentScalarWhereInput[]
    OR?: StudentScalarWhereInput[]
    NOT?: StudentScalarWhereInput | StudentScalarWhereInput[]
    id?: IntFilter<"Student"> | number
    firstName?: StringFilter<"Student"> | string
    lastName?: StringFilter<"Student"> | string
    class?: StringFilter<"Student"> | string
    stream?: StringFilter<"Student"> | string
    guardianId?: IntFilter<"Student"> | number
    isArchived?: BoolFilter<"Student"> | boolean
  }

  export type TeacherAssignmentUpsertWithWhereUniqueWithoutTeacherInput = {
    where: TeacherAssignmentWhereUniqueInput
    update: XOR<TeacherAssignmentUpdateWithoutTeacherInput, TeacherAssignmentUncheckedUpdateWithoutTeacherInput>
    create: XOR<TeacherAssignmentCreateWithoutTeacherInput, TeacherAssignmentUncheckedCreateWithoutTeacherInput>
  }

  export type TeacherAssignmentUpdateWithWhereUniqueWithoutTeacherInput = {
    where: TeacherAssignmentWhereUniqueInput
    data: XOR<TeacherAssignmentUpdateWithoutTeacherInput, TeacherAssignmentUncheckedUpdateWithoutTeacherInput>
  }

  export type TeacherAssignmentUpdateManyWithWhereWithoutTeacherInput = {
    where: TeacherAssignmentScalarWhereInput
    data: XOR<TeacherAssignmentUpdateManyMutationInput, TeacherAssignmentUncheckedUpdateManyWithoutTeacherInput>
  }

  export type TeacherAssignmentScalarWhereInput = {
    AND?: TeacherAssignmentScalarWhereInput | TeacherAssignmentScalarWhereInput[]
    OR?: TeacherAssignmentScalarWhereInput[]
    NOT?: TeacherAssignmentScalarWhereInput | TeacherAssignmentScalarWhereInput[]
    id?: IntFilter<"TeacherAssignment"> | number
    teacherId?: IntFilter<"TeacherAssignment"> | number
    class?: StringFilter<"TeacherAssignment"> | string
    stream?: StringFilter<"TeacherAssignment"> | string
    subject?: StringFilter<"TeacherAssignment"> | string
    createdAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
    updatedAt?: DateTimeFilter<"TeacherAssignment"> | Date | string
  }

  export type AttendanceUpsertWithWhereUniqueWithoutRecordedByInput = {
    where: AttendanceWhereUniqueInput
    update: XOR<AttendanceUpdateWithoutRecordedByInput, AttendanceUncheckedUpdateWithoutRecordedByInput>
    create: XOR<AttendanceCreateWithoutRecordedByInput, AttendanceUncheckedCreateWithoutRecordedByInput>
  }

  export type AttendanceUpdateWithWhereUniqueWithoutRecordedByInput = {
    where: AttendanceWhereUniqueInput
    data: XOR<AttendanceUpdateWithoutRecordedByInput, AttendanceUncheckedUpdateWithoutRecordedByInput>
  }

  export type AttendanceUpdateManyWithWhereWithoutRecordedByInput = {
    where: AttendanceScalarWhereInput
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyWithoutRecordedByInput>
  }

  export type AttendanceScalarWhereInput = {
    AND?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
    OR?: AttendanceScalarWhereInput[]
    NOT?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
    id?: IntFilter<"Attendance"> | number
    studentId?: IntFilter<"Attendance"> | number
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    recordedById?: IntNullableFilter<"Attendance"> | number | null
  }

  export type AcademicCalendarAuditUpsertWithWhereUniqueWithoutActorInput = {
    where: AcademicCalendarAuditWhereUniqueInput
    update: XOR<AcademicCalendarAuditUpdateWithoutActorInput, AcademicCalendarAuditUncheckedUpdateWithoutActorInput>
    create: XOR<AcademicCalendarAuditCreateWithoutActorInput, AcademicCalendarAuditUncheckedCreateWithoutActorInput>
  }

  export type AcademicCalendarAuditUpdateWithWhereUniqueWithoutActorInput = {
    where: AcademicCalendarAuditWhereUniqueInput
    data: XOR<AcademicCalendarAuditUpdateWithoutActorInput, AcademicCalendarAuditUncheckedUpdateWithoutActorInput>
  }

  export type AcademicCalendarAuditUpdateManyWithWhereWithoutActorInput = {
    where: AcademicCalendarAuditScalarWhereInput
    data: XOR<AcademicCalendarAuditUpdateManyMutationInput, AcademicCalendarAuditUncheckedUpdateManyWithoutActorInput>
  }

  export type AcademicCalendarAuditScalarWhereInput = {
    AND?: AcademicCalendarAuditScalarWhereInput | AcademicCalendarAuditScalarWhereInput[]
    OR?: AcademicCalendarAuditScalarWhereInput[]
    NOT?: AcademicCalendarAuditScalarWhereInput | AcademicCalendarAuditScalarWhereInput[]
    id?: IntFilter<"AcademicCalendarAudit"> | number
    actorId?: IntFilter<"AcademicCalendarAudit"> | number
    action?: StringFilter<"AcademicCalendarAudit"> | string
    entityType?: StringFilter<"AcademicCalendarAudit"> | string
    entityId?: IntFilter<"AcademicCalendarAudit"> | number
    oldValues?: JsonNullableFilter<"AcademicCalendarAudit">
    newValues?: JsonNullableFilter<"AcademicCalendarAudit">
    createdAt?: DateTimeFilter<"AcademicCalendarAudit"> | Date | string
  }

  export type UserCreateWithoutStudentsInput = {
    email: string
    password: string
    role: string
    teacherAssignments?: TeacherAssignmentCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateWithoutStudentsInput = {
    id?: number
    email: string
    password: string
    role: string
    teacherAssignments?: TeacherAssignmentUncheckedCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceUncheckedCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserCreateOrConnectWithoutStudentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutStudentsInput, UserUncheckedCreateWithoutStudentsInput>
  }

  export type MarkCreateWithoutStudentInput = {
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
    assessment?: AssessmentCreateNestedOneWithoutMarksInput
  }

  export type MarkUncheckedCreateWithoutStudentInput = {
    id?: number
    assessmentId?: number | null
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type MarkCreateOrConnectWithoutStudentInput = {
    where: MarkWhereUniqueInput
    create: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput>
  }

  export type MarkCreateManyStudentInputEnvelope = {
    data: MarkCreateManyStudentInput | MarkCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type AttendanceCreateWithoutStudentInput = {
    date: Date | string
    status: string
    recordedBy?: UserCreateNestedOneWithoutAttendanceRecordsInput
  }

  export type AttendanceUncheckedCreateWithoutStudentInput = {
    id?: number
    date: Date | string
    status: string
    recordedById?: number | null
  }

  export type AttendanceCreateOrConnectWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    create: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput>
  }

  export type AttendanceCreateManyStudentInputEnvelope = {
    data: AttendanceCreateManyStudentInput | AttendanceCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type FeePaymentCreateWithoutStudentInput = {
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
    assessment: FeeAssessmentCreateNestedOneWithoutPaymentsInput
  }

  export type FeePaymentUncheckedCreateWithoutStudentInput = {
    id?: number
    assessmentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type FeePaymentCreateOrConnectWithoutStudentInput = {
    where: FeePaymentWhereUniqueInput
    create: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput>
  }

  export type FeePaymentCreateManyStudentInputEnvelope = {
    data: FeePaymentCreateManyStudentInput | FeePaymentCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutStudentsInput = {
    update: XOR<UserUpdateWithoutStudentsInput, UserUncheckedUpdateWithoutStudentsInput>
    create: XOR<UserCreateWithoutStudentsInput, UserUncheckedCreateWithoutStudentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutStudentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutStudentsInput, UserUncheckedUpdateWithoutStudentsInput>
  }

  export type UserUpdateWithoutStudentsInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    teacherAssignments?: TeacherAssignmentUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateWithoutStudentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    teacherAssignments?: TeacherAssignmentUncheckedUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUncheckedUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedUpdateManyWithoutActorNestedInput
  }

  export type MarkUpsertWithWhereUniqueWithoutStudentInput = {
    where: MarkWhereUniqueInput
    update: XOR<MarkUpdateWithoutStudentInput, MarkUncheckedUpdateWithoutStudentInput>
    create: XOR<MarkCreateWithoutStudentInput, MarkUncheckedCreateWithoutStudentInput>
  }

  export type MarkUpdateWithWhereUniqueWithoutStudentInput = {
    where: MarkWhereUniqueInput
    data: XOR<MarkUpdateWithoutStudentInput, MarkUncheckedUpdateWithoutStudentInput>
  }

  export type MarkUpdateManyWithWhereWithoutStudentInput = {
    where: MarkScalarWhereInput
    data: XOR<MarkUpdateManyMutationInput, MarkUncheckedUpdateManyWithoutStudentInput>
  }

  export type MarkScalarWhereInput = {
    AND?: MarkScalarWhereInput | MarkScalarWhereInput[]
    OR?: MarkScalarWhereInput[]
    NOT?: MarkScalarWhereInput | MarkScalarWhereInput[]
    id?: IntFilter<"Mark"> | number
    studentId?: IntFilter<"Mark"> | number
    assessmentId?: IntNullableFilter<"Mark"> | number | null
    subject?: StringFilter<"Mark"> | string
    term?: StringFilter<"Mark"> | string
    academicYear?: IntFilter<"Mark"> | number
    score?: IntFilter<"Mark"> | number
    grade?: StringFilter<"Mark"> | string
  }

  export type AttendanceUpsertWithWhereUniqueWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    update: XOR<AttendanceUpdateWithoutStudentInput, AttendanceUncheckedUpdateWithoutStudentInput>
    create: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput>
  }

  export type AttendanceUpdateWithWhereUniqueWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    data: XOR<AttendanceUpdateWithoutStudentInput, AttendanceUncheckedUpdateWithoutStudentInput>
  }

  export type AttendanceUpdateManyWithWhereWithoutStudentInput = {
    where: AttendanceScalarWhereInput
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyWithoutStudentInput>
  }

  export type FeePaymentUpsertWithWhereUniqueWithoutStudentInput = {
    where: FeePaymentWhereUniqueInput
    update: XOR<FeePaymentUpdateWithoutStudentInput, FeePaymentUncheckedUpdateWithoutStudentInput>
    create: XOR<FeePaymentCreateWithoutStudentInput, FeePaymentUncheckedCreateWithoutStudentInput>
  }

  export type FeePaymentUpdateWithWhereUniqueWithoutStudentInput = {
    where: FeePaymentWhereUniqueInput
    data: XOR<FeePaymentUpdateWithoutStudentInput, FeePaymentUncheckedUpdateWithoutStudentInput>
  }

  export type FeePaymentUpdateManyWithWhereWithoutStudentInput = {
    where: FeePaymentScalarWhereInput
    data: XOR<FeePaymentUpdateManyMutationInput, FeePaymentUncheckedUpdateManyWithoutStudentInput>
  }

  export type FeePaymentScalarWhereInput = {
    AND?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
    OR?: FeePaymentScalarWhereInput[]
    NOT?: FeePaymentScalarWhereInput | FeePaymentScalarWhereInput[]
    id?: IntFilter<"FeePayment"> | number
    studentId?: IntFilter<"FeePayment"> | number
    assessmentId?: IntFilter<"FeePayment"> | number
    amount?: DecimalFilter<"FeePayment"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"FeePayment"> | Date | string
    receiptNumber?: StringFilter<"FeePayment"> | string
    idempotencyKey?: StringNullableFilter<"FeePayment"> | string | null
  }

  export type UserCreateWithoutTeacherAssignmentsInput = {
    email: string
    password: string
    role: string
    students?: StudentCreateNestedManyWithoutGuardianInput
    attendanceRecords?: AttendanceCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateWithoutTeacherAssignmentsInput = {
    id?: number
    email: string
    password: string
    role: string
    students?: StudentUncheckedCreateNestedManyWithoutGuardianInput
    attendanceRecords?: AttendanceUncheckedCreateNestedManyWithoutRecordedByInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserCreateOrConnectWithoutTeacherAssignmentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTeacherAssignmentsInput, UserUncheckedCreateWithoutTeacherAssignmentsInput>
  }

  export type AssessmentCreateWithoutAssignmentInput = {
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    gradingScale: GradingScaleCreateNestedOneWithoutAssessmentsInput
    marks?: MarkCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateWithoutAssignmentInput = {
    id?: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    marks?: MarkUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentCreateOrConnectWithoutAssignmentInput = {
    where: AssessmentWhereUniqueInput
    create: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput>
  }

  export type AssessmentCreateManyAssignmentInputEnvelope = {
    data: AssessmentCreateManyAssignmentInput | AssessmentCreateManyAssignmentInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutTeacherAssignmentsInput = {
    update: XOR<UserUpdateWithoutTeacherAssignmentsInput, UserUncheckedUpdateWithoutTeacherAssignmentsInput>
    create: XOR<UserCreateWithoutTeacherAssignmentsInput, UserUncheckedCreateWithoutTeacherAssignmentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutTeacherAssignmentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutTeacherAssignmentsInput, UserUncheckedUpdateWithoutTeacherAssignmentsInput>
  }

  export type UserUpdateWithoutTeacherAssignmentsInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutGuardianNestedInput
    attendanceRecords?: AttendanceUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateWithoutTeacherAssignmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutGuardianNestedInput
    attendanceRecords?: AttendanceUncheckedUpdateManyWithoutRecordedByNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedUpdateManyWithoutActorNestedInput
  }

  export type AssessmentUpsertWithWhereUniqueWithoutAssignmentInput = {
    where: AssessmentWhereUniqueInput
    update: XOR<AssessmentUpdateWithoutAssignmentInput, AssessmentUncheckedUpdateWithoutAssignmentInput>
    create: XOR<AssessmentCreateWithoutAssignmentInput, AssessmentUncheckedCreateWithoutAssignmentInput>
  }

  export type AssessmentUpdateWithWhereUniqueWithoutAssignmentInput = {
    where: AssessmentWhereUniqueInput
    data: XOR<AssessmentUpdateWithoutAssignmentInput, AssessmentUncheckedUpdateWithoutAssignmentInput>
  }

  export type AssessmentUpdateManyWithWhereWithoutAssignmentInput = {
    where: AssessmentScalarWhereInput
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyWithoutAssignmentInput>
  }

  export type AssessmentScalarWhereInput = {
    AND?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
    OR?: AssessmentScalarWhereInput[]
    NOT?: AssessmentScalarWhereInput | AssessmentScalarWhereInput[]
    id?: IntFilter<"Assessment"> | number
    assignmentId?: IntFilter<"Assessment"> | number
    gradingScaleId?: IntFilter<"Assessment"> | number
    name?: StringFilter<"Assessment"> | string
    term?: StringFilter<"Assessment"> | string
    academicYear?: IntFilter<"Assessment"> | number
    maxScore?: IntFilter<"Assessment"> | number
    createdAt?: DateTimeFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeFilter<"Assessment"> | Date | string
  }

  export type TeacherAssignmentCreateWithoutAssessmentsInput = {
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teacher: UserCreateNestedOneWithoutTeacherAssignmentsInput
  }

  export type TeacherAssignmentUncheckedCreateWithoutAssessmentsInput = {
    id?: number
    teacherId: number
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeacherAssignmentCreateOrConnectWithoutAssessmentsInput = {
    where: TeacherAssignmentWhereUniqueInput
    create: XOR<TeacherAssignmentCreateWithoutAssessmentsInput, TeacherAssignmentUncheckedCreateWithoutAssessmentsInput>
  }

  export type GradingScaleCreateWithoutAssessmentsInput = {
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    gradeBands?: GradeBandCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleUncheckedCreateWithoutAssessmentsInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    gradeBands?: GradeBandUncheckedCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleCreateOrConnectWithoutAssessmentsInput = {
    where: GradingScaleWhereUniqueInput
    create: XOR<GradingScaleCreateWithoutAssessmentsInput, GradingScaleUncheckedCreateWithoutAssessmentsInput>
  }

  export type MarkCreateWithoutAssessmentInput = {
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
    student: StudentCreateNestedOneWithoutMarksInput
  }

  export type MarkUncheckedCreateWithoutAssessmentInput = {
    id?: number
    studentId: number
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type MarkCreateOrConnectWithoutAssessmentInput = {
    where: MarkWhereUniqueInput
    create: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput>
  }

  export type MarkCreateManyAssessmentInputEnvelope = {
    data: MarkCreateManyAssessmentInput | MarkCreateManyAssessmentInput[]
    skipDuplicates?: boolean
  }

  export type TeacherAssignmentUpsertWithoutAssessmentsInput = {
    update: XOR<TeacherAssignmentUpdateWithoutAssessmentsInput, TeacherAssignmentUncheckedUpdateWithoutAssessmentsInput>
    create: XOR<TeacherAssignmentCreateWithoutAssessmentsInput, TeacherAssignmentUncheckedCreateWithoutAssessmentsInput>
    where?: TeacherAssignmentWhereInput
  }

  export type TeacherAssignmentUpdateToOneWithWhereWithoutAssessmentsInput = {
    where?: TeacherAssignmentWhereInput
    data: XOR<TeacherAssignmentUpdateWithoutAssessmentsInput, TeacherAssignmentUncheckedUpdateWithoutAssessmentsInput>
  }

  export type TeacherAssignmentUpdateWithoutAssessmentsInput = {
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teacher?: UserUpdateOneRequiredWithoutTeacherAssignmentsNestedInput
  }

  export type TeacherAssignmentUncheckedUpdateWithoutAssessmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    teacherId?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GradingScaleUpsertWithoutAssessmentsInput = {
    update: XOR<GradingScaleUpdateWithoutAssessmentsInput, GradingScaleUncheckedUpdateWithoutAssessmentsInput>
    create: XOR<GradingScaleCreateWithoutAssessmentsInput, GradingScaleUncheckedCreateWithoutAssessmentsInput>
    where?: GradingScaleWhereInput
  }

  export type GradingScaleUpdateToOneWithWhereWithoutAssessmentsInput = {
    where?: GradingScaleWhereInput
    data: XOR<GradingScaleUpdateWithoutAssessmentsInput, GradingScaleUncheckedUpdateWithoutAssessmentsInput>
  }

  export type GradingScaleUpdateWithoutAssessmentsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    gradeBands?: GradeBandUpdateManyWithoutGradingScaleNestedInput
  }

  export type GradingScaleUncheckedUpdateWithoutAssessmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    gradeBands?: GradeBandUncheckedUpdateManyWithoutGradingScaleNestedInput
  }

  export type MarkUpsertWithWhereUniqueWithoutAssessmentInput = {
    where: MarkWhereUniqueInput
    update: XOR<MarkUpdateWithoutAssessmentInput, MarkUncheckedUpdateWithoutAssessmentInput>
    create: XOR<MarkCreateWithoutAssessmentInput, MarkUncheckedCreateWithoutAssessmentInput>
  }

  export type MarkUpdateWithWhereUniqueWithoutAssessmentInput = {
    where: MarkWhereUniqueInput
    data: XOR<MarkUpdateWithoutAssessmentInput, MarkUncheckedUpdateWithoutAssessmentInput>
  }

  export type MarkUpdateManyWithWhereWithoutAssessmentInput = {
    where: MarkScalarWhereInput
    data: XOR<MarkUpdateManyMutationInput, MarkUncheckedUpdateManyWithoutAssessmentInput>
  }

  export type GradeBandCreateWithoutGradingScaleInput = {
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
  }

  export type GradeBandUncheckedCreateWithoutGradingScaleInput = {
    id?: number
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
  }

  export type GradeBandCreateOrConnectWithoutGradingScaleInput = {
    where: GradeBandWhereUniqueInput
    create: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput>
  }

  export type GradeBandCreateManyGradingScaleInputEnvelope = {
    data: GradeBandCreateManyGradingScaleInput | GradeBandCreateManyGradingScaleInput[]
    skipDuplicates?: boolean
  }

  export type AssessmentCreateWithoutGradingScaleInput = {
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    assignment: TeacherAssignmentCreateNestedOneWithoutAssessmentsInput
    marks?: MarkCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateWithoutGradingScaleInput = {
    id?: number
    assignmentId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    marks?: MarkUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentCreateOrConnectWithoutGradingScaleInput = {
    where: AssessmentWhereUniqueInput
    create: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput>
  }

  export type AssessmentCreateManyGradingScaleInputEnvelope = {
    data: AssessmentCreateManyGradingScaleInput | AssessmentCreateManyGradingScaleInput[]
    skipDuplicates?: boolean
  }

  export type GradeBandUpsertWithWhereUniqueWithoutGradingScaleInput = {
    where: GradeBandWhereUniqueInput
    update: XOR<GradeBandUpdateWithoutGradingScaleInput, GradeBandUncheckedUpdateWithoutGradingScaleInput>
    create: XOR<GradeBandCreateWithoutGradingScaleInput, GradeBandUncheckedCreateWithoutGradingScaleInput>
  }

  export type GradeBandUpdateWithWhereUniqueWithoutGradingScaleInput = {
    where: GradeBandWhereUniqueInput
    data: XOR<GradeBandUpdateWithoutGradingScaleInput, GradeBandUncheckedUpdateWithoutGradingScaleInput>
  }

  export type GradeBandUpdateManyWithWhereWithoutGradingScaleInput = {
    where: GradeBandScalarWhereInput
    data: XOR<GradeBandUpdateManyMutationInput, GradeBandUncheckedUpdateManyWithoutGradingScaleInput>
  }

  export type GradeBandScalarWhereInput = {
    AND?: GradeBandScalarWhereInput | GradeBandScalarWhereInput[]
    OR?: GradeBandScalarWhereInput[]
    NOT?: GradeBandScalarWhereInput | GradeBandScalarWhereInput[]
    id?: IntFilter<"GradeBand"> | number
    gradingScaleId?: IntFilter<"GradeBand"> | number
    grade?: StringFilter<"GradeBand"> | string
    minimumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFilter<"GradeBand"> | Decimal | DecimalJsLike | number | string
    remark?: StringFilter<"GradeBand"> | string
  }

  export type AssessmentUpsertWithWhereUniqueWithoutGradingScaleInput = {
    where: AssessmentWhereUniqueInput
    update: XOR<AssessmentUpdateWithoutGradingScaleInput, AssessmentUncheckedUpdateWithoutGradingScaleInput>
    create: XOR<AssessmentCreateWithoutGradingScaleInput, AssessmentUncheckedCreateWithoutGradingScaleInput>
  }

  export type AssessmentUpdateWithWhereUniqueWithoutGradingScaleInput = {
    where: AssessmentWhereUniqueInput
    data: XOR<AssessmentUpdateWithoutGradingScaleInput, AssessmentUncheckedUpdateWithoutGradingScaleInput>
  }

  export type AssessmentUpdateManyWithWhereWithoutGradingScaleInput = {
    where: AssessmentScalarWhereInput
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyWithoutGradingScaleInput>
  }

  export type GradingScaleCreateWithoutGradeBandsInput = {
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assessments?: AssessmentCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleUncheckedCreateWithoutGradeBandsInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assessments?: AssessmentUncheckedCreateNestedManyWithoutGradingScaleInput
  }

  export type GradingScaleCreateOrConnectWithoutGradeBandsInput = {
    where: GradingScaleWhereUniqueInput
    create: XOR<GradingScaleCreateWithoutGradeBandsInput, GradingScaleUncheckedCreateWithoutGradeBandsInput>
  }

  export type GradingScaleUpsertWithoutGradeBandsInput = {
    update: XOR<GradingScaleUpdateWithoutGradeBandsInput, GradingScaleUncheckedUpdateWithoutGradeBandsInput>
    create: XOR<GradingScaleCreateWithoutGradeBandsInput, GradingScaleUncheckedCreateWithoutGradeBandsInput>
    where?: GradingScaleWhereInput
  }

  export type GradingScaleUpdateToOneWithWhereWithoutGradeBandsInput = {
    where?: GradingScaleWhereInput
    data: XOR<GradingScaleUpdateWithoutGradeBandsInput, GradingScaleUncheckedUpdateWithoutGradeBandsInput>
  }

  export type GradingScaleUpdateWithoutGradeBandsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessments?: AssessmentUpdateManyWithoutGradingScaleNestedInput
  }

  export type GradingScaleUncheckedUpdateWithoutGradeBandsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessments?: AssessmentUncheckedUpdateManyWithoutGradingScaleNestedInput
  }

  export type StudentCreateWithoutMarksInput = {
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    guardian: UserCreateNestedOneWithoutStudentsInput
    attendance?: AttendanceCreateNestedManyWithoutStudentInput
    fees?: FeePaymentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutMarksInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived?: boolean
    attendance?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    fees?: FeePaymentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutMarksInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutMarksInput, StudentUncheckedCreateWithoutMarksInput>
  }

  export type AssessmentCreateWithoutMarksInput = {
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
    assignment: TeacherAssignmentCreateNestedOneWithoutAssessmentsInput
    gradingScale: GradingScaleCreateNestedOneWithoutAssessmentsInput
  }

  export type AssessmentUncheckedCreateWithoutMarksInput = {
    id?: number
    assignmentId: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentCreateOrConnectWithoutMarksInput = {
    where: AssessmentWhereUniqueInput
    create: XOR<AssessmentCreateWithoutMarksInput, AssessmentUncheckedCreateWithoutMarksInput>
  }

  export type StudentUpsertWithoutMarksInput = {
    update: XOR<StudentUpdateWithoutMarksInput, StudentUncheckedUpdateWithoutMarksInput>
    create: XOR<StudentCreateWithoutMarksInput, StudentUncheckedCreateWithoutMarksInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutMarksInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutMarksInput, StudentUncheckedUpdateWithoutMarksInput>
  }

  export type StudentUpdateWithoutMarksInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    guardian?: UserUpdateOneRequiredWithoutStudentsNestedInput
    attendance?: AttendanceUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutMarksInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    guardianId?: IntFieldUpdateOperationsInput | number
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    attendance?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type AssessmentUpsertWithoutMarksInput = {
    update: XOR<AssessmentUpdateWithoutMarksInput, AssessmentUncheckedUpdateWithoutMarksInput>
    create: XOR<AssessmentCreateWithoutMarksInput, AssessmentUncheckedCreateWithoutMarksInput>
    where?: AssessmentWhereInput
  }

  export type AssessmentUpdateToOneWithWhereWithoutMarksInput = {
    where?: AssessmentWhereInput
    data: XOR<AssessmentUpdateWithoutMarksInput, AssessmentUncheckedUpdateWithoutMarksInput>
  }

  export type AssessmentUpdateWithoutMarksInput = {
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignment?: TeacherAssignmentUpdateOneRequiredWithoutAssessmentsNestedInput
    gradingScale?: GradingScaleUpdateOneRequiredWithoutAssessmentsNestedInput
  }

  export type AssessmentUncheckedUpdateWithoutMarksInput = {
    id?: IntFieldUpdateOperationsInput | number
    assignmentId?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentCreateWithoutAttendanceInput = {
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    guardian: UserCreateNestedOneWithoutStudentsInput
    marks?: MarkCreateNestedManyWithoutStudentInput
    fees?: FeePaymentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutAttendanceInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived?: boolean
    marks?: MarkUncheckedCreateNestedManyWithoutStudentInput
    fees?: FeePaymentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutAttendanceInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutAttendanceInput, StudentUncheckedCreateWithoutAttendanceInput>
  }

  export type UserCreateWithoutAttendanceRecordsInput = {
    email: string
    password: string
    role: string
    students?: StudentCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentCreateNestedManyWithoutTeacherInput
    academicCalendarAudits?: AcademicCalendarAuditCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateWithoutAttendanceRecordsInput = {
    id?: number
    email: string
    password: string
    role: string
    students?: StudentUncheckedCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentUncheckedCreateNestedManyWithoutTeacherInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserCreateOrConnectWithoutAttendanceRecordsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAttendanceRecordsInput, UserUncheckedCreateWithoutAttendanceRecordsInput>
  }

  export type StudentUpsertWithoutAttendanceInput = {
    update: XOR<StudentUpdateWithoutAttendanceInput, StudentUncheckedUpdateWithoutAttendanceInput>
    create: XOR<StudentCreateWithoutAttendanceInput, StudentUncheckedCreateWithoutAttendanceInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutAttendanceInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutAttendanceInput, StudentUncheckedUpdateWithoutAttendanceInput>
  }

  export type StudentUpdateWithoutAttendanceInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    guardian?: UserUpdateOneRequiredWithoutStudentsNestedInput
    marks?: MarkUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutAttendanceInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    guardianId?: IntFieldUpdateOperationsInput | number
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    marks?: MarkUncheckedUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type UserUpsertWithoutAttendanceRecordsInput = {
    update: XOR<UserUpdateWithoutAttendanceRecordsInput, UserUncheckedUpdateWithoutAttendanceRecordsInput>
    create: XOR<UserCreateWithoutAttendanceRecordsInput, UserUncheckedCreateWithoutAttendanceRecordsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAttendanceRecordsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAttendanceRecordsInput, UserUncheckedUpdateWithoutAttendanceRecordsInput>
  }

  export type UserUpdateWithoutAttendanceRecordsInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUpdateManyWithoutTeacherNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateWithoutAttendanceRecordsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUncheckedUpdateManyWithoutTeacherNestedInput
    academicCalendarAudits?: AcademicCalendarAuditUncheckedUpdateManyWithoutActorNestedInput
  }

  export type StudentCreateWithoutFeesInput = {
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
    guardian: UserCreateNestedOneWithoutStudentsInput
    marks?: MarkCreateNestedManyWithoutStudentInput
    attendance?: AttendanceCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutFeesInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    guardianId: number
    isArchived?: boolean
    marks?: MarkUncheckedCreateNestedManyWithoutStudentInput
    attendance?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutFeesInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutFeesInput, StudentUncheckedCreateWithoutFeesInput>
  }

  export type FeeAssessmentCreateWithoutPaymentsInput = {
    class: string
    term: string
    academicYear: number
    amountDue: Decimal | DecimalJsLike | number | string
  }

  export type FeeAssessmentUncheckedCreateWithoutPaymentsInput = {
    id?: number
    class: string
    term: string
    academicYear: number
    amountDue: Decimal | DecimalJsLike | number | string
  }

  export type FeeAssessmentCreateOrConnectWithoutPaymentsInput = {
    where: FeeAssessmentWhereUniqueInput
    create: XOR<FeeAssessmentCreateWithoutPaymentsInput, FeeAssessmentUncheckedCreateWithoutPaymentsInput>
  }

  export type StudentUpsertWithoutFeesInput = {
    update: XOR<StudentUpdateWithoutFeesInput, StudentUncheckedUpdateWithoutFeesInput>
    create: XOR<StudentCreateWithoutFeesInput, StudentUncheckedCreateWithoutFeesInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutFeesInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutFeesInput, StudentUncheckedUpdateWithoutFeesInput>
  }

  export type StudentUpdateWithoutFeesInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    guardian?: UserUpdateOneRequiredWithoutStudentsNestedInput
    marks?: MarkUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutFeesInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    guardianId?: IntFieldUpdateOperationsInput | number
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    marks?: MarkUncheckedUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type FeeAssessmentUpsertWithoutPaymentsInput = {
    update: XOR<FeeAssessmentUpdateWithoutPaymentsInput, FeeAssessmentUncheckedUpdateWithoutPaymentsInput>
    create: XOR<FeeAssessmentCreateWithoutPaymentsInput, FeeAssessmentUncheckedCreateWithoutPaymentsInput>
    where?: FeeAssessmentWhereInput
  }

  export type FeeAssessmentUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: FeeAssessmentWhereInput
    data: XOR<FeeAssessmentUpdateWithoutPaymentsInput, FeeAssessmentUncheckedUpdateWithoutPaymentsInput>
  }

  export type FeeAssessmentUpdateWithoutPaymentsInput = {
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type FeeAssessmentUncheckedUpdateWithoutPaymentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    amountDue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type FeePaymentCreateWithoutAssessmentInput = {
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
    student: StudentCreateNestedOneWithoutFeesInput
  }

  export type FeePaymentUncheckedCreateWithoutAssessmentInput = {
    id?: number
    studentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type FeePaymentCreateOrConnectWithoutAssessmentInput = {
    where: FeePaymentWhereUniqueInput
    create: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput>
  }

  export type FeePaymentCreateManyAssessmentInputEnvelope = {
    data: FeePaymentCreateManyAssessmentInput | FeePaymentCreateManyAssessmentInput[]
    skipDuplicates?: boolean
  }

  export type FeePaymentUpsertWithWhereUniqueWithoutAssessmentInput = {
    where: FeePaymentWhereUniqueInput
    update: XOR<FeePaymentUpdateWithoutAssessmentInput, FeePaymentUncheckedUpdateWithoutAssessmentInput>
    create: XOR<FeePaymentCreateWithoutAssessmentInput, FeePaymentUncheckedCreateWithoutAssessmentInput>
  }

  export type FeePaymentUpdateWithWhereUniqueWithoutAssessmentInput = {
    where: FeePaymentWhereUniqueInput
    data: XOR<FeePaymentUpdateWithoutAssessmentInput, FeePaymentUncheckedUpdateWithoutAssessmentInput>
  }

  export type FeePaymentUpdateManyWithWhereWithoutAssessmentInput = {
    where: FeePaymentScalarWhereInput
    data: XOR<FeePaymentUpdateManyMutationInput, FeePaymentUncheckedUpdateManyWithoutAssessmentInput>
  }

  export type AcademicTermCreateWithoutAcademicYearInput = {
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicTermUncheckedCreateWithoutAcademicYearInput = {
    id?: number
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicTermCreateOrConnectWithoutAcademicYearInput = {
    where: AcademicTermWhereUniqueInput
    create: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput>
  }

  export type AcademicTermCreateManyAcademicYearInputEnvelope = {
    data: AcademicTermCreateManyAcademicYearInput | AcademicTermCreateManyAcademicYearInput[]
    skipDuplicates?: boolean
  }

  export type AcademicTermUpsertWithWhereUniqueWithoutAcademicYearInput = {
    where: AcademicTermWhereUniqueInput
    update: XOR<AcademicTermUpdateWithoutAcademicYearInput, AcademicTermUncheckedUpdateWithoutAcademicYearInput>
    create: XOR<AcademicTermCreateWithoutAcademicYearInput, AcademicTermUncheckedCreateWithoutAcademicYearInput>
  }

  export type AcademicTermUpdateWithWhereUniqueWithoutAcademicYearInput = {
    where: AcademicTermWhereUniqueInput
    data: XOR<AcademicTermUpdateWithoutAcademicYearInput, AcademicTermUncheckedUpdateWithoutAcademicYearInput>
  }

  export type AcademicTermUpdateManyWithWhereWithoutAcademicYearInput = {
    where: AcademicTermScalarWhereInput
    data: XOR<AcademicTermUpdateManyMutationInput, AcademicTermUncheckedUpdateManyWithoutAcademicYearInput>
  }

  export type AcademicTermScalarWhereInput = {
    AND?: AcademicTermScalarWhereInput | AcademicTermScalarWhereInput[]
    OR?: AcademicTermScalarWhereInput[]
    NOT?: AcademicTermScalarWhereInput | AcademicTermScalarWhereInput[]
    id?: IntFilter<"AcademicTerm"> | number
    academicYearId?: IntFilter<"AcademicTerm"> | number
    termNumber?: IntFilter<"AcademicTerm"> | number
    startDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    endDate?: DateTimeFilter<"AcademicTerm"> | Date | string
    isActive?: BoolFilter<"AcademicTerm"> | boolean
    createdAt?: DateTimeFilter<"AcademicTerm"> | Date | string
    updatedAt?: DateTimeFilter<"AcademicTerm"> | Date | string
  }

  export type AcademicYearCreateWithoutTermsInput = {
    year: number
    startDate: Date | string
    endDate: Date | string
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicYearUncheckedCreateWithoutTermsInput = {
    id?: number
    year: number
    startDate: Date | string
    endDate: Date | string
    isCurrent?: boolean
    isClosed?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicYearCreateOrConnectWithoutTermsInput = {
    where: AcademicYearWhereUniqueInput
    create: XOR<AcademicYearCreateWithoutTermsInput, AcademicYearUncheckedCreateWithoutTermsInput>
  }

  export type AcademicYearUpsertWithoutTermsInput = {
    update: XOR<AcademicYearUpdateWithoutTermsInput, AcademicYearUncheckedUpdateWithoutTermsInput>
    create: XOR<AcademicYearCreateWithoutTermsInput, AcademicYearUncheckedCreateWithoutTermsInput>
    where?: AcademicYearWhereInput
  }

  export type AcademicYearUpdateToOneWithWhereWithoutTermsInput = {
    where?: AcademicYearWhereInput
    data: XOR<AcademicYearUpdateWithoutTermsInput, AcademicYearUncheckedUpdateWithoutTermsInput>
  }

  export type AcademicYearUpdateWithoutTermsInput = {
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicYearUncheckedUpdateWithoutTermsInput = {
    id?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    isClosed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutAcademicCalendarAuditsInput = {
    email: string
    password: string
    role: string
    students?: StudentCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceCreateNestedManyWithoutRecordedByInput
  }

  export type UserUncheckedCreateWithoutAcademicCalendarAuditsInput = {
    id?: number
    email: string
    password: string
    role: string
    students?: StudentUncheckedCreateNestedManyWithoutGuardianInput
    teacherAssignments?: TeacherAssignmentUncheckedCreateNestedManyWithoutTeacherInput
    attendanceRecords?: AttendanceUncheckedCreateNestedManyWithoutRecordedByInput
  }

  export type UserCreateOrConnectWithoutAcademicCalendarAuditsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAcademicCalendarAuditsInput, UserUncheckedCreateWithoutAcademicCalendarAuditsInput>
  }

  export type UserUpsertWithoutAcademicCalendarAuditsInput = {
    update: XOR<UserUpdateWithoutAcademicCalendarAuditsInput, UserUncheckedUpdateWithoutAcademicCalendarAuditsInput>
    create: XOR<UserCreateWithoutAcademicCalendarAuditsInput, UserUncheckedCreateWithoutAcademicCalendarAuditsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAcademicCalendarAuditsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAcademicCalendarAuditsInput, UserUncheckedUpdateWithoutAcademicCalendarAuditsInput>
  }

  export type UserUpdateWithoutAcademicCalendarAuditsInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUpdateManyWithoutRecordedByNestedInput
  }

  export type UserUncheckedUpdateWithoutAcademicCalendarAuditsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutGuardianNestedInput
    teacherAssignments?: TeacherAssignmentUncheckedUpdateManyWithoutTeacherNestedInput
    attendanceRecords?: AttendanceUncheckedUpdateManyWithoutRecordedByNestedInput
  }

  export type StudentCreateManyGuardianInput = {
    id?: number
    firstName: string
    lastName: string
    class: string
    stream: string
    isArchived?: boolean
  }

  export type TeacherAssignmentCreateManyTeacherInput = {
    id?: number
    class: string
    stream: string
    subject: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AttendanceCreateManyRecordedByInput = {
    id?: number
    studentId: number
    date: Date | string
    status: string
  }

  export type AcademicCalendarAuditCreateManyActorInput = {
    id?: number
    action: string
    entityType: string
    entityId: number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type StudentUpdateWithoutGuardianInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    marks?: MarkUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutGuardianInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
    marks?: MarkUncheckedUpdateManyWithoutStudentNestedInput
    attendance?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    fees?: FeePaymentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateManyWithoutGuardianInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    isArchived?: BoolFieldUpdateOperationsInput | boolean
  }

  export type TeacherAssignmentUpdateWithoutTeacherInput = {
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessments?: AssessmentUpdateManyWithoutAssignmentNestedInput
  }

  export type TeacherAssignmentUncheckedUpdateWithoutTeacherInput = {
    id?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessments?: AssessmentUncheckedUpdateManyWithoutAssignmentNestedInput
  }

  export type TeacherAssignmentUncheckedUpdateManyWithoutTeacherInput = {
    id?: IntFieldUpdateOperationsInput | number
    class?: StringFieldUpdateOperationsInput | string
    stream?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceUpdateWithoutRecordedByInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    student?: StudentUpdateOneRequiredWithoutAttendanceNestedInput
  }

  export type AttendanceUncheckedUpdateWithoutRecordedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AttendanceUncheckedUpdateManyWithoutRecordedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AcademicCalendarAuditUpdateWithoutActorInput = {
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicCalendarAuditUncheckedUpdateWithoutActorInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicCalendarAuditUncheckedUpdateManyWithoutActorInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: IntFieldUpdateOperationsInput | number
    oldValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarkCreateManyStudentInput = {
    id?: number
    assessmentId?: number | null
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type AttendanceCreateManyStudentInput = {
    id?: number
    date: Date | string
    status: string
    recordedById?: number | null
  }

  export type FeePaymentCreateManyStudentInput = {
    id?: number
    assessmentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type MarkUpdateWithoutStudentInput = {
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    assessment?: AssessmentUpdateOneWithoutMarksNestedInput
  }

  export type MarkUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    assessmentId?: NullableIntFieldUpdateOperationsInput | number | null
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type MarkUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    assessmentId?: NullableIntFieldUpdateOperationsInput | number | null
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type AttendanceUpdateWithoutStudentInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    recordedBy?: UserUpdateOneWithoutAttendanceRecordsNestedInput
  }

  export type AttendanceUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    recordedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AttendanceUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    recordedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FeePaymentUpdateWithoutStudentInput = {
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    assessment?: FeeAssessmentUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type FeePaymentUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    assessmentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FeePaymentUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    assessmentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AssessmentCreateManyAssignmentInput = {
    id?: number
    gradingScaleId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentUpdateWithoutAssignmentInput = {
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    gradingScale?: GradingScaleUpdateOneRequiredWithoutAssessmentsNestedInput
    marks?: MarkUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateWithoutAssignmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    marks?: MarkUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateManyWithoutAssignmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    gradingScaleId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarkCreateManyAssessmentInput = {
    id?: number
    studentId: number
    subject: string
    term: string
    academicYear: number
    score: number
    grade: string
  }

  export type MarkUpdateWithoutAssessmentInput = {
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    student?: StudentUpdateOneRequiredWithoutMarksNestedInput
  }

  export type MarkUncheckedUpdateWithoutAssessmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type MarkUncheckedUpdateManyWithoutAssessmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
  }

  export type GradeBandCreateManyGradingScaleInput = {
    id?: number
    grade: string
    minimumPercent: Decimal | DecimalJsLike | number | string
    maximumPercent: Decimal | DecimalJsLike | number | string
    remark: string
  }

  export type AssessmentCreateManyGradingScaleInput = {
    id?: number
    assignmentId: number
    name: string
    term: string
    academicYear: number
    maxScore: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GradeBandUpdateWithoutGradingScaleInput = {
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type GradeBandUncheckedUpdateWithoutGradingScaleInput = {
    id?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type GradeBandUncheckedUpdateManyWithoutGradingScaleInput = {
    id?: IntFieldUpdateOperationsInput | number
    grade?: StringFieldUpdateOperationsInput | string
    minimumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maximumPercent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remark?: StringFieldUpdateOperationsInput | string
  }

  export type AssessmentUpdateWithoutGradingScaleInput = {
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignment?: TeacherAssignmentUpdateOneRequiredWithoutAssessmentsNestedInput
    marks?: MarkUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateWithoutGradingScaleInput = {
    id?: IntFieldUpdateOperationsInput | number
    assignmentId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    marks?: MarkUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateManyWithoutGradingScaleInput = {
    id?: IntFieldUpdateOperationsInput | number
    assignmentId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    term?: StringFieldUpdateOperationsInput | string
    academicYear?: IntFieldUpdateOperationsInput | number
    maxScore?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FeePaymentCreateManyAssessmentInput = {
    id?: number
    studentId: number
    amount: Decimal | DecimalJsLike | number | string
    date: Date | string
    receiptNumber: string
    idempotencyKey?: string | null
  }

  export type FeePaymentUpdateWithoutAssessmentInput = {
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
    student?: StudentUpdateOneRequiredWithoutFeesNestedInput
  }

  export type FeePaymentUncheckedUpdateWithoutAssessmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FeePaymentUncheckedUpdateManyWithoutAssessmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    receiptNumber?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AcademicTermCreateManyAcademicYearInput = {
    id?: number
    termNumber: number
    startDate: Date | string
    endDate: Date | string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AcademicTermUpdateWithoutAcademicYearInput = {
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicTermUncheckedUpdateWithoutAcademicYearInput = {
    id?: IntFieldUpdateOperationsInput | number
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AcademicTermUncheckedUpdateManyWithoutAcademicYearInput = {
    id?: IntFieldUpdateOperationsInput | number
    termNumber?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}