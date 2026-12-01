import { useState, useMemo } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import BaseCipherDemo from './BaseCipherDemo';
import { Schema, DynamicForm } from '../../DynamicForm/DynamicForm';
import { Cipher } from '../../../../../dist/types';
import styles from './CipherDemo.module.css';

type GenericCipherDemoProps = {
  schema: Schema;
  createCipherInstance: (constructorConfig: Record<string, any>) => Cipher;
  title?: string;
};

export default function GenericCipherDemo({
  schema,
  createCipherInstance,
  title = 'Demo',
}: GenericCipherDemoProps) {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';

  // Safe fallback: empty object if constructorOptions is undefined
  const constructorFields =
    schema.constructorOptions?.type === 'object'
      ? schema.constructorOptions.fields
      : {};

  const [isEncodeOpen, setIsEncodeOpen] = useState(false);
  const [isDecodeOpen, setIsDecodeOpen] = useState(false);

  const cipherFields =
    schema.cipher?.type === 'object' ? schema.cipher.fields : {};
  const encodeFields =
    schema.encode?.type === 'object' ? schema.encode.fields : {};
  const decodeFields =
    schema.decode?.type === 'object' ? schema.decode.fields : {};

  const hasEncodeOptions = Object.keys(encodeFields).length > 0;
  const hasDecodeOptions = Object.keys(decodeFields).length > 0;

  const [constructorConfig, setConstructorConfig] = useState<
    Record<string, any>
  >({});
  const [cipherConfiguration, setCipherConfiguration] = useState<
    Record<string, any>
  >({});
  const [encodeOptions, setEncodeOptions] = useState<Record<string, any>>({});
  const [decodeOptions, setDecodeOptions] = useState<Record<string, any>>({});

  const cipherInstance = useMemo(() => {
    return createCipherInstance(constructorConfig || {});
  }, [constructorConfig, createCipherInstance]);

  return (
    <div className={styles.demoContainer}>
      <h2 className={styles.sectionTitle}>{title}</h2>

      {Object.keys(constructorFields).length > 0 && (
        <div className={styles.formSection}>
          <h3 className={styles.subsectionTitle}>
            {isCzech ? 'Možnosti konstruktoru' : 'Constructor Options'}
          </h3>
          <DynamicForm
            schema={constructorFields}
            values={constructorConfig}
            onChange={setConstructorConfig}
          />
        </div>
      )}

      {Object.keys(cipherFields).length > 0 && (
        <div className={styles.formSection}>
          <h3 className={styles.subsectionTitle}>
            {isCzech ? 'Nastavení šifry' : 'Configuration'}
          </h3>
          <DynamicForm
            schema={cipherFields}
            values={cipherConfiguration}
            onChange={setCipherConfiguration}
          />
        </div>
      )}

      {(hasEncodeOptions || hasDecodeOptions) && (
        <div className={styles.optionsGrid}>
          {hasEncodeOptions && (
            <details className={styles.optionsPanel} open={isEncodeOpen}>
              <summary
                className={styles.optionsTitle}
                onClick={(e) => {
                  e.preventDefault();
                  setIsEncodeOpen(!isEncodeOpen);
                }}
              >
                <span>
                  {isCzech ? 'Možnosti zašifrování' : 'Encode Options'}
                </span>
              </summary>
              {isEncodeOpen && (
                <div className={styles.optionsContent}>
                  <DynamicForm
                    schema={encodeFields}
                    values={encodeOptions}
                    onChange={setEncodeOptions}
                  />
                </div>
              )}
            </details>
          )}

          {hasDecodeOptions && (
            <details className={styles.optionsPanel} open={isDecodeOpen}>
              <summary
                className={styles.optionsTitle}
                onClick={(e) => {
                  e.preventDefault();
                  setIsDecodeOpen(!isDecodeOpen);
                }}
              >
                <span>
                  {isCzech ? 'Možnosti rozluštění' : 'Decode Options'}
                </span>
              </summary>
              {isDecodeOpen && (
                <div className={styles.optionsContent}>
                  <DynamicForm
                    schema={decodeFields}
                    values={decodeOptions}
                    onChange={setDecodeOptions}
                  />
                </div>
              )}
            </details>
          )}
        </div>
      )}

      {cipherInstance && (
        <BaseCipherDemo
          cipher={cipherInstance}
          cipherConfiguration={cipherConfiguration}
          encodeOptions={encodeOptions}
          decodeOptions={decodeOptions}
          defaultValue={
            isCzech
              ? 'Tajna zprava'
              : 'The quick brown fox jumps over the lazy dog'
          }
        />
      )}
    </div>
  );
}
